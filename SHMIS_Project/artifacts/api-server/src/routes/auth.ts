import { Router, IRouter } from "express";
import { db, usersTable, studentsTable } from "@workspace/db";
import { eq } from "drizzle-orm";

const router: IRouter = Router();

router.post("/auth/login", async (req, res) => {
  const { username, password } = req.body as { username: string; password: string };
  if (!username || !password) {
    return res.status(400).json({ error: "Username and password required" });
  }

  const [user] = await db
    .select()
    .from(usersTable)
    .where(eq(usersTable.username, username.trim()));

  if (!user || user.password !== password) {
    return res.status(401).json({ error: "Invalid username or password" });
  }

  let studentData = null;
  if (user.role === "student" && user.studentId) {
    const [s] = await db.select().from(studentsTable).where(eq(studentsTable.id, user.studentId));
    if (s) {
      studentData = { id: s.id, name: s.name, studentId: s.studentId, course: s.course, semester: s.semester };
    }
  }

  (req as any).session.userId = user.id;
  (req as any).session.role = user.role;
  (req as any).session.studentId = user.studentId ?? null;

  res.json({
    id: user.id,
    username: user.username,
    role: user.role,
    studentId: user.studentId ?? null,
    student: studentData,
  });
});

router.post("/auth/logout", (req, res) => {
  (req as any).session.destroy(() => {
    res.json({ success: true });
  });
});

router.get("/auth/me", async (req, res) => {
  const session = (req as any).session;
  if (!session.userId) {
    return res.status(401).json({ error: "Not authenticated" });
  }

  const [user] = await db.select().from(usersTable).where(eq(usersTable.id, session.userId));
  if (!user) {
    return res.status(401).json({ error: "Not authenticated" });
  }

  let studentData = null;
  if (user.role === "student" && user.studentId) {
    const [s] = await db.select().from(studentsTable).where(eq(studentsTable.id, user.studentId));
    if (s) {
      studentData = { id: s.id, name: s.name, studentId: s.studentId, course: s.course, semester: s.semester };
    }
  }

  res.json({
    id: user.id,
    username: user.username,
    role: user.role,
    studentId: user.studentId ?? null,
    student: studentData,
  });
});

export default router;
