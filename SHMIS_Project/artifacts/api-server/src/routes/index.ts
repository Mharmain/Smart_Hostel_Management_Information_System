import { Router, type IRouter } from "express";
import healthRouter from "./health";
import authRouter from "./auth";
import studentsRouter from "./students";
import roomsRouter from "./rooms";
import allocationsRouter from "./allocations";
import feesRouter from "./fees";
import complaintsRouter from "./complaints";
import visitorsRouter from "./visitors";
import dashboardRouter from "./dashboard";

const router: IRouter = Router();

router.use(healthRouter);
router.use(authRouter);
router.use(studentsRouter);
router.use(roomsRouter);
router.use(allocationsRouter);
router.use(feesRouter);
router.use(complaintsRouter);
router.use(visitorsRouter);
router.use(dashboardRouter);

export default router;
