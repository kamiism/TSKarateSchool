import { Router } from "express";
import { staffController } from "../controllers/staff/staff.controller.ts";
import { validate, verifyStaffJwt } from "../middlewares/auth.middleware.ts";
import { asyncHandler } from "../utils/asyncHandler.ts";
import { staffAddStudentSchema } from "../validators/auth.validator.ts";

const staffRouter = Router();

staffRouter.post(
  "/add-student",
  verifyStaffJwt,
  validate(staffAddStudentSchema),
  asyncHandler(staffController.addStudent),
);

staffRouter.get(
  "/students",
  verifyStaffJwt,
  asyncHandler(staffController.fetchStudents),
);

export default staffRouter;
