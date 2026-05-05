import { Router, IRouter } from "express";
import { db, studentsTable, roomsTable, feesTable, complaintsTable, visitorsTable, allocationsTable } from "@workspace/db";
import { eq, ne } from "drizzle-orm";

const router: IRouter = Router();

router.get("/dashboard/stats", async (req, res) => {
  const students = await db.select().from(studentsTable);
  const rooms = await db.select().from(roomsTable);
  const fees = await db.select().from(feesTable);
  const complaints = await db.select().from(complaintsTable);

  const today = new Date().toISOString().split("T")[0];
  const visitors = await db.select().from(visitorsTable);
  const visitorsToday = visitors.filter((v) => v.checkInTime.startsWith(today)).length;

  const totalStudents = students.length;
  const activeStudents = students.filter((s) => s.status === "active").length;
  const totalRooms = rooms.length;
  const availableRooms = rooms.filter((r) => r.status === "available").length;
  const occupiedRooms = rooms.filter((r) => r.status === "occupied").length;

  const totalFeesPending = fees
    .filter((f) => f.status !== "paid")
    .reduce((sum, f) => sum + parseFloat(f.amount), 0);
  const totalFeesCollected = fees
    .filter((f) => f.status === "paid")
    .reduce((sum, f) => sum + parseFloat(f.amount), 0);

  const openComplaints = complaints.filter((c) => c.status === "open" || c.status === "in_progress").length;
  const occupancyRate = totalRooms > 0 ? Math.round((occupiedRooms / totalRooms) * 1000) / 1000 : 0;

  res.json({
    totalStudents,
    activeStudents,
    totalRooms,
    availableRooms,
    occupiedRooms,
    totalFeesPending,
    totalFeesCollected,
    openComplaints,
    visitorsToday,
    occupancyRate,
  });
});

router.get("/dashboard/recent-activity", async (req, res) => {
  const activities: Array<{
    id: string;
    type: string;
    message: string;
    timestamp: string;
    entityId: number;
  }> = [];

  const students = await db.select().from(studentsTable);
  const recentStudents = students
    .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
    .slice(0, 3);
  for (const s of recentStudents) {
    activities.push({
      id: `student-${s.id}`,
      type: "student_registered",
      message: `${s.name} registered as a new student`,
      timestamp: s.createdAt.toISOString(),
      entityId: s.id,
    });
  }

  const allocations = await db.select().from(allocationsTable);
  const recentAllocs = allocations
    .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
    .slice(0, 3);
  for (const alloc of recentAllocs) {
    const [student] = await db.select({ name: studentsTable.name }).from(studentsTable).where(eq(studentsTable.id, alloc.studentId));
    const [room] = await db.select({ roomNumber: roomsTable.roomNumber }).from(roomsTable).where(eq(roomsTable.id, alloc.roomId));
    activities.push({
      id: `alloc-${alloc.id}`,
      type: "room_allocated",
      message: `Room ${room?.roomNumber ?? "?"} allocated to ${student?.name ?? "?"}`,
      timestamp: alloc.createdAt.toISOString(),
      entityId: alloc.id,
    });
  }

  const fees = await db.select().from(feesTable);
  const paidFees = fees
    .filter((f) => f.status === "paid" && f.paidDate)
    .sort((a, b) => (b.paidDate ?? "").localeCompare(a.paidDate ?? ""))
    .slice(0, 2);
  for (const fee of paidFees) {
    const [student] = await db.select({ name: studentsTable.name }).from(studentsTable).where(eq(studentsTable.id, fee.studentId));
    activities.push({
      id: `fee-${fee.id}`,
      type: "fee_paid",
      message: `Fee of PKR ${parseFloat(fee.amount).toLocaleString()} paid by ${student?.name ?? "?"}`,
      timestamp: fee.createdAt.toISOString(),
      entityId: fee.id,
    });
  }

  const complaints = await db.select().from(complaintsTable);
  const recentComplaints = complaints
    .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
    .slice(0, 2);
  for (const c of recentComplaints) {
    const [student] = await db.select({ name: studentsTable.name }).from(studentsTable).where(eq(studentsTable.id, c.studentId));
    activities.push({
      id: `complaint-${c.id}`,
      type: "complaint_filed",
      message: `Complaint "${c.title}" filed by ${student?.name ?? "?"}`,
      timestamp: c.createdAt.toISOString(),
      entityId: c.id,
    });
  }

  const visitors = await db.select().from(visitorsTable);
  const recentVisitors = visitors
    .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
    .slice(0, 2);
  for (const v of recentVisitors) {
    const [student] = await db.select({ name: studentsTable.name }).from(studentsTable).where(eq(studentsTable.id, v.studentId));
    activities.push({
      id: `visitor-${v.id}`,
      type: "visitor_logged",
      message: `${v.visitorName} visited ${student?.name ?? "?"} (${v.relationship})`,
      timestamp: v.createdAt.toISOString(),
      entityId: v.id,
    });
  }

  activities.sort((a, b) => b.timestamp.localeCompare(a.timestamp));
  res.json(activities.slice(0, 10));
});

export default router;
