import { Router, IRouter } from "express";
import { db, roomsTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import {
  CreateRoomBody,
  ListRoomsQueryParams,
  GetRoomParams,
  UpdateRoomParams,
  UpdateRoomBody,
  DeleteRoomParams,
} from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/rooms", async (req, res) => {
  const query = ListRoomsQueryParams.parse(req.query);
  let rows = await db.select().from(roomsTable);
  if (query.status) {
    rows = rows.filter((r) => r.status === query.status);
  }
  res.json(
    rows.map((r) => ({
      ...r,
      monthlyFee: parseFloat(r.monthlyFee),
      createdAt: r.createdAt.toISOString(),
    })),
  );
});

router.post("/rooms", async (req, res) => {
  const body = CreateRoomBody.parse(req.body);
  const [row] = await db
    .insert(roomsTable)
    .values({
      roomNumber: body.roomNumber,
      floor: body.floor,
      type: body.type,
      capacity: body.capacity,
      status: body.status ?? "available",
      monthlyFee: String(body.monthlyFee),
    })
    .returning();
  res.status(201).json({ ...row, monthlyFee: parseFloat(row.monthlyFee), createdAt: row.createdAt.toISOString() });
});

router.get("/rooms/:id", async (req, res) => {
  const { id } = GetRoomParams.parse({ id: Number(req.params.id) });
  const [row] = await db.select().from(roomsTable).where(eq(roomsTable.id, id));
  if (!row) return res.status(404).json({ error: "Room not found" });
  res.json({ ...row, monthlyFee: parseFloat(row.monthlyFee), createdAt: row.createdAt.toISOString() });
});

router.put("/rooms/:id", async (req, res) => {
  const { id } = UpdateRoomParams.parse({ id: Number(req.params.id) });
  const body = UpdateRoomBody.parse(req.body);
  const [row] = await db
    .update(roomsTable)
    .set({
      roomNumber: body.roomNumber,
      floor: body.floor,
      type: body.type,
      capacity: body.capacity,
      status: body.status ?? "available",
      monthlyFee: String(body.monthlyFee),
    })
    .where(eq(roomsTable.id, id))
    .returning();
  if (!row) return res.status(404).json({ error: "Room not found" });
  res.json({ ...row, monthlyFee: parseFloat(row.monthlyFee), createdAt: row.createdAt.toISOString() });
});

router.delete("/rooms/:id", async (req, res) => {
  const { id } = DeleteRoomParams.parse({ id: Number(req.params.id) });
  await db.delete(roomsTable).where(eq(roomsTable.id, id));
  res.status(204).send();
});

export default router;
