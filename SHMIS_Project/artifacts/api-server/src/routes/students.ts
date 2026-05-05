import { Router, IRouter } from "express";
import { db, studentsTable } from "@workspace/db";
import { eq, ilike, or } from "drizzle-orm";
import {
  CreateStudentBody,
  ListStudentsQueryParams,
  GetStudentParams,
  UpdateStudentParams,
  UpdateStudentBody,
  DeleteStudentParams,
} from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/students", async (req, res) => {
  const query = ListStudentsQueryParams.parse(req.query);
  let rows = await db.select().from(studentsTable);
  if (query.status) {
    rows = rows.filter((r) => r.status === query.status);
  }
  if (query.search) {
    const s = query.search.toLowerCase();
    rows = rows.filter(
      (r) =>
        r.name.toLowerCase().includes(s) ||
        r.studentId.toLowerCase().includes(s) ||
        r.email.toLowerCase().includes(s),
    );
  }
  res.json(
    rows.map((r) => ({
      ...r,
      createdAt: r.createdAt.toISOString(),
    })),
  );
});

router.post("/students", async (req, res) => {
  const body = CreateStudentBody.parse(req.body);
  const [row] = await db
    .insert(studentsTable)
    .values({
      studentId: body.studentId,
      name: body.name,
      email: body.email,
      phone: body.phone,
      cnic: body.cnic,
      course: body.course,
      semester: body.semester,
      status: body.status ?? "active",
      emergencyContact: body.emergencyContact,
    })
    .returning();
  res.status(201).json({ ...row, createdAt: row.createdAt.toISOString() });
});

router.get("/students/:id", async (req, res) => {
  const { id } = GetStudentParams.parse({ id: Number(req.params.id) });
  const [row] = await db.select().from(studentsTable).where(eq(studentsTable.id, id));
  if (!row) return res.status(404).json({ error: "Student not found" });
  res.json({ ...row, createdAt: row.createdAt.toISOString() });
});

router.put("/students/:id", async (req, res) => {
  const { id } = UpdateStudentParams.parse({ id: Number(req.params.id) });
  const body = UpdateStudentBody.parse(req.body);
  const [row] = await db
    .update(studentsTable)
    .set({
      studentId: body.studentId,
      name: body.name,
      email: body.email,
      phone: body.phone,
      cnic: body.cnic,
      course: body.course,
      semester: body.semester,
      status: body.status ?? "active",
      emergencyContact: body.emergencyContact,
    })
    .where(eq(studentsTable.id, id))
    .returning();
  if (!row) return res.status(404).json({ error: "Student not found" });
  res.json({ ...row, createdAt: row.createdAt.toISOString() });
});

router.delete("/students/:id", async (req, res) => {
  const { id } = DeleteStudentParams.parse({ id: Number(req.params.id) });
  await db.delete(studentsTable).where(eq(studentsTable.id, id));
  res.status(204).send();
});

export default router;
