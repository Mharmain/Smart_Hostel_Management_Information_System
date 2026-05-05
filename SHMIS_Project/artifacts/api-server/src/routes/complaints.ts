import { Router, IRouter } from "express";
import { db, complaintsTable, studentsTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import {
  CreateComplaintBody,
  ListComplaintsQueryParams,
  UpdateComplaintParams,
  UpdateComplaintBody,
} from "@workspace/api-zod";

const router: IRouter = Router();

const enrichComplaint = async (c: typeof complaintsTable.$inferSelect) => {
  const [student] = await db.select({ name: studentsTable.name }).from(studentsTable).where(eq(studentsTable.id, c.studentId));
  return {
    ...c,
    studentName: student?.name ?? "Unknown",
    createdAt: c.createdAt.toISOString(),
    updatedAt: c.updatedAt.toISOString(),
  };
};

router.get("/complaints", async (req, res) => {
  const query = ListComplaintsQueryParams.parse(req.query);
  let rows = await db.select().from(complaintsTable);
  if (query.status) rows = rows.filter((r) => r.status === query.status);
  if (query.studentId) rows = rows.filter((r) => r.studentId === query.studentId);
  const enriched = await Promise.all(rows.map(enrichComplaint));
  res.json(enriched.sort((a, b) => b.createdAt.localeCompare(a.createdAt)));
});

router.post("/complaints", async (req, res) => {
  const body = CreateComplaintBody.parse(req.body);
  const [complaint] = await db
    .insert(complaintsTable)
    .values({
      studentId: body.studentId,
      category: body.category,
      title: body.title,
      description: body.description,
      priority: body.priority,
    })
    .returning();
  res.status(201).json(await enrichComplaint(complaint));
});

router.put("/complaints/:id", async (req, res) => {
  const { id } = UpdateComplaintParams.parse({ id: Number(req.params.id) });
  const body = UpdateComplaintBody.parse(req.body);
  const [complaint] = await db
    .update(complaintsTable)
    .set({
      status: body.status,
      ...(body.priority ? { priority: body.priority } : {}),
      updatedAt: new Date(),
    })
    .where(eq(complaintsTable.id, id))
    .returning();
  if (!complaint) return res.status(404).json({ error: "Complaint not found" });
  res.json(await enrichComplaint(complaint));
});

export default router;
