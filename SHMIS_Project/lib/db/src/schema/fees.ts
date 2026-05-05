import { pgTable, serial, integer, text, numeric, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const feesTable = pgTable("fees", {
  id: serial("id").primaryKey(),
  studentId: integer("student_id").notNull(),
  feeType: text("fee_type", { enum: ["monthly_rent", "mess", "utility", "fine", "registration"] }).notNull(),
  amount: numeric("amount", { precision: 10, scale: 2 }).notNull(),
  dueDate: text("due_date").notNull(),
  paidDate: text("paid_date"),
  status: text("status", { enum: ["pending", "paid", "overdue"] }).notNull().default("pending"),
  month: text("month").notNull(),
  description: text("description"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertFeeSchema = createInsertSchema(feesTable).omit({ id: true, paidDate: true, status: true, createdAt: true });
export type InsertFee = z.infer<typeof insertFeeSchema>;
export type Fee = typeof feesTable.$inferSelect;
