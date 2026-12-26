import type { NextFunction, Request, Response } from "express";
import { sendError, sendSuccess } from "../../utils/response.ts";
import { API_RESPONSE_MESSAGES, STATUS_CODES } from "../../config/constants.ts";
import { User } from "../../models/User.ts";

class StaffController {
  async fetchStudents(req: Request, res: Response, next: NextFunction) {
    const { mode } = req.query;
    if (mode && mode !== "offline" && mode !== "hybrid") {
      return sendError(
        res,
        STATUS_CODES.BAD_REQUEST,
        "Invalid mode. Mode must be either 'offline' or 'hybrid'.",
      );
    }
    const students = await User.find({ mode: mode }).select(
      "firstName middleName lastName belt points email username phoneNumber",
    );
    if (students) {
      sendSuccess(
        res,
        STATUS_CODES.OK,
        API_RESPONSE_MESSAGES.SUCCESS,
        students,
      );
    } else {
      return sendError(
        res,
        STATUS_CODES.SERVER_ERROR,
        API_RESPONSE_MESSAGES.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async addStudent(req: Request, res: Response, next: NextFunction) {
    if (req.body.firstName.trim() === "" || req.body.lastName.trim() === "") {
      return sendError(
        res,
        STATUS_CODES.BAD_REQUEST,
        "First name and last name are required",
      );
    }

    const user = await User.findOne({
      $and: [
        { firstName: req.body.firstName },
        { lastName: req.body.lastName },
      ],
    });

    if (user) {
      return sendError(
        res,
        STATUS_CODES.CONFLICT,
        API_RESPONSE_MESSAGES.CONFLICT,
      );
    }
    const newStudent = await User.create({
      firstName: req.body.firstName,
      middleName: req.body.middleName || "",
      lastName: req.body.lastName,
      belt: req.body.belt || "White",
    });

    if (newStudent) {
      sendSuccess(
        res,
        STATUS_CODES.CREATED,
        API_RESPONSE_MESSAGES.CREATED,
        newStudent,
      );
    } else {
      return sendError(
        res,
        STATUS_CODES.SERVER_ERROR,
        API_RESPONSE_MESSAGES.INTERNAL_SERVER_ERROR,
      );
    }
  }
}

export const staffController = new StaffController();
