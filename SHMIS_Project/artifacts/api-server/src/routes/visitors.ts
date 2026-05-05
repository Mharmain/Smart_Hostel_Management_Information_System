import { Router, IRouter } from "express";
import { db, visitorsTable, studentsTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import {
  CreateVisitorBody,
  ListVisitorsQueryParams,
  CheckoutVisitorParams,
} from "@workspace/api-zod";

const router: IRouter = Router();

const enrichVisitor = async (v: typeof visitorsTable.$inferSelect) => {
  const [student] = await db.select({ name: studentsTable.name }).from(studentsTable).where(eq(studentsTable.id, v.studentId));
  return {
    ...v,
    studentName: student?.name ?? "Unknown",
    createdAt: v.createdAt.toISOString(),
  };
};

router.get("/visitors", async (req, res) => {
  const query = ListVisitorsQueryParams.parse(req.query);
  let rows = await db.select().from(visitorsTable);
  if (query.studentId) rows = rows.filter((r) => r.studentId === query.studentId);
  if (query.date) {
    rows = rows.filter((r) => r.checkInTime.startsWith(query.date!));
  }
  const enriched = await Promise.all(rows.map(enrichVisitor));
  res.json(enriched.sort((a, b) => b.checkInTime.localeCompare(a.checkInTime)));
});

router.post("/visitors", async (req, res) => {
  const body = CreateVisitorBody.parse(req.body);
  const [visitor] = await db
    .insert(visitorsTable)
    .values({
      studentId: body.studentId,
      visitorName: body.visitorName,
      visitorPhone: body.visitorPhone,
      relationship: body.relationship,
      purpose: body.purpose,
      checkInTime: body.checkInTime,
    })
    .returning();
  res.status(201).json(await enrichVisitor(visitor));
});

router.put("/visitors/:id/checkout", async (req, res) => {
  const { id } = CheckoutVisitorParams.parse({ id: Number(req.params.id) });
  const now = new Date().toISOString();
  const [visitor] = await db
    .update(visitorsTable)
    .set({ checkOutTime: now })
    .where(eq(visitorsTable.id, id))
    .returning();
  if (!visitor) return res.status(404).json({ error: "Visitor not found" });
  res.json(await enrichVisitor(visitor));
});

export default router;
