import { Router } from "express";
import authRouter from "./auth.routes.ts";
import quizRouter from "./quiz.routes.ts";
import staffRouter from "./staff.routes.ts";

const router = Router();

router.use("/auth", authRouter);
router.use("/quiz", quizRouter);
router.use("/staff", staffRouter);

export default router;
