import { Router, IRouter } from "express";
import { db, allocationsTable, studentsTable, roomsTable } from "@workspace/db";
import { eq, and } from "drizzle-orm";
import {
  CreateAllocationBody,
  ListAllocationsQueryParams,
  EndAllocationParams,
} from "@workspace/api-zod";

const router: IRouter = Router();

const enrichAllocation = async (alloc: typeof allocationsTable.$inferSelect) => {
  const [student] = await db.select({ name: studentsTable.name }).from(studentsTable).where(eq(studentsTable.id, alloc.studentId));
  const [room] = await db.select({ roomNumber: roomsTable.roomNumber }).from(roomsTable).where(eq(roomsTable.id, alloc.roomId));
  return {
    ...alloc,
    studentName: student?.name ?? "Unknown",
    roomNumber: room?.roomNumber ?? "Unknown",
    createdAt: alloc.createdAt.toISOString(),
  };
};

router.get("/allocations", async (req, res) => {
  const query = ListAllocationsQueryParams.parse(req.query);
  let rows = await db.select().from(allocationsTable);
  if (query.studentId) {
    rows = rows.filter((r) => r.studentId === query.studentId);
  }
  if (query.active !== undefined) {
    rows = rows.filter((r) => r.isActive === query.active);
  }
  const enriched = await Promise.all(rows.map(enrichAllocation));
  res.json(enriched);
});

router.post("/allocations", async (req, res) => {
  const body = CreateAllocationBody.parse(req.body);

  const existing = await db.select().from(allocationsTable).where(
    and(eq(allocationsTable.studentId, body.studentId), eq(allocationsTable.isActive, true)),
  );
  if (existing.length > 0) {
    return res.status(400).json({ error: "Student already has an active room allocation" });
  }

  const [alloc] = await db
    .insert(allocationsTable)
    .values({
      studentId: body.studentId,
      roomId: body.roomId,
      checkInDate: body.checkInDate,
    })
    .returning();

  await db.update(roomsTable).set({ status: "occupied" }).where(eq(roomsTable.id, body.roomId));
  await db
    .update(roomsTable)
    .set({ occupancy: (await db.select({ occ: roomsTable.occupancy }).from(roomsTable).where(eq(roomsTable.id, body.roomId)))[0].occ + 1 })
    .where(eq(roomsTable.id, body.roomId));

  res.status(201).json(await enrichAllocation(alloc));
});

router.put("/allocations/:id/end", async (req, res) => {
  const { id } = EndAllocationParams.parse({ id: Number(req.params.id) });
  const [existing] = await db.select().from(allocationsTable).where(eq(allocationsTable.id, id));
  if (!existing) return res.status(404).json({ error: "Allocation not found" });

  const today = new Date().toISOString().split("T")[0];
  const [alloc] = await db
    .update(allocationsTable)
    .set({ isActive: false, checkOutDate: today })
    .where(eq(allocationsTable.id, id))
    .returning();

  const remainingActive = await db.select().from(allocationsTable).where(
    and(eq(allocationsTable.roomId, existing.roomId), eq(allocationsTable.isActive, true)),
  );
  if (remainingActive.length === 0) {
    await db.update(roomsTable).set({ status: "available" }).where(eq(roomsTable.id, existing.roomId));
  }
  const [room] = await db.select({ occ: roomsTable.occupancy }).from(roomsTable).where(eq(roomsTable.id, existing.roomId));
  await db.update(roomsTable).set({ occupancy: Math.max(0, room.occ - 1) }).where(eq(roomsTable.id, existing.roomId));

  res.json(await enrichAllocation(alloc));
});

export default router;
