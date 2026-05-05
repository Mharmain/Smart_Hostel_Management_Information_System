import { Router, IRouter } from "express";
import { db, feesTable, studentsTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import {
  CreateFeeBody,
  ListFeesQueryParams,
  PayFeeParams,
} from "@workspace/api-zod";

const router: IRouter = Router();

const enrichFee = async (fee: typeof feesTable.$inferSelect) => {
  const [student] = await db.select({ name: studentsTable.name }).from(studentsTable).where(eq(studentsTable.id, fee.studentId));
  return {
    ...fee,
    studentName: student?.name ?? "Unknown",
    amount: parseFloat(fee.amount),
    createdAt: fee.createdAt.toISOString(),
  };
};

router.get("/fees", async (req, res) => {
  const query = ListFeesQueryParams.parse(req.query);
  let rows = await db.select().from(feesTable);

  const today = new Date().toISOString().split("T")[0];
  for (const row of rows) {
    if (row.status === "pending" && row.dueDate < today) {
      await db.update(feesTable).set({ status: "overdue" }).where(eq(feesTable.id, row.id));
      row.status = "overdue";
    }
  }

  if (query.studentId) rows = rows.filter((r) => r.studentId === query.studentId);
  if (query.status) rows = rows.filter((r) => r.status === query.status);

  const enriched = await Promise.all(rows.map(enrichFee));
  res.json(enriched);
});

router.post("/fees", async (req, res) => {
  const body = CreateFeeBody.parse(req.body);
  const [fee] = await db
    .insert(feesTable)
    .values({
      studentId: body.studentId,
      feeType: body.feeType,
      amount: String(body.amount),
      dueDate: body.dueDate,
      month: body.month,
      description: body.description,
    })
    .returning();
  res.status(201).json(await enrichFee(fee));
});

router.put("/fees/:id/pay", async (req, res) => {
  const { id } = PayFeeParams.parse({ id: Number(req.params.id) });
  const today = new Date().toISOString().split("T")[0];
  const [fee] = await db
    .update(feesTable)
    .set({ status: "paid", paidDate: today })
    .where(eq(feesTable.id, id))
    .returning();
  if (!fee) return res.status(404).json({ error: "Fee not found" });
  res.json(await enrichFee(fee));
});

router.get("/fees/dues-summary", async (req, res) => {
  const students = await db.select().from(studentsTable).where(eq(studentsTable.status, "active"));
  const allFees = await db.select().from(feesTable);

  const summary = students.map((student) => {
    const studentFees = allFees.filter(
      (f) => f.studentId === student.id && f.status !== "paid",
    );
    const totalDue = studentFees.reduce((sum, f) => sum + parseFloat(f.amount), 0);
    const overdueCount = studentFees.filter((f) => f.status === "overdue").length;
    const pendingCount = studentFees.filter((f) => f.status === "pending").length;
    return {
      studentId: student.id,
      studentName: student.name,
      totalDue,
      overdueCount,
      pendingCount,
    };
  });

  res.json(summary.filter((s) => s.totalDue > 0));
});

export default router;
