import z from "zod";

const jsonObject = <T extends z.ZodType>(schema: T) =>
  z.preprocess((value) => {
    if (typeof value === "string") {
      return JSON.parse(value);
    }
    return value;
  }, schema);

export const registerSchema = z.object({
  firstName: z.string(),
  middleName: z.string().optional(),
  lastName: z.string(),
  dob: z.string().optional(), // Taken optional for now
  age: z.coerce.number().positive().optional(),
  sex: z.enum(["male", "female", "others"]).optional(), // Taken optional for now
  bloodGroup: z
    .enum(["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"])
    .optional(),

  nationality: z.string().optional(),
  maritalStatus: z.enum(["unmarried", "married"]).optional(),
  fatherName: z.string().optional(), // Taken optional for now
  motherName: z.string().optional(), // Taken optional for now
  email: z.email().optional(), // Taken optional for now
  phoneNumber: z.string().optional(), // Taken optional for now
  postalAddress: jsonObject(
    z.object({
      address: z.string(),
      pinCode: z.coerce.number(),
    }),
  ).optional(), // Taken optional for now

  permanentAddress: jsonObject(
    z.object({
      address: z.string(),
      pinCode: z.coerce.number(),
    }),
  ).optional(), // Taken optional for now
  height: z.coerce.number().optional(), // Taken optional for now
  weight: z.coerce.number().optional(), // Taken optional for now
  disability: jsonObject(
    z.object({
      hasDisability: z.coerce.boolean().default(false),
      description: z.string().default(""),
    }),
  ).optional(), // Taken optional for now

  username: z.string().optional(), // Taken optional for now
  password: z.string().optional(), // Taken optional for now
});

export const loginSchema = z.object({
  identifier: z.string(),
  password: z.string(),
});

export const staffLoginSchema = z.object({
  identifier: z.string(),
  password: z.string(),
});

export const staffCreateSchema = z.object({
  name: z.string(),
  email: z.email(),
  username: z.string(),
  password: z.string(),
  role: z.enum(["Admin", "Moderator"]),
});

export const staffAddStudentSchema = z.object({
  firstName: z.string(),
  middleName: z.string().optional(),
  lastName: z.string(),
  belt: z.enum([
    "White",
    "Yellow",
    "Orange",
    "Green",
    "Blue-II",
    "Blue-I",
    "Purple-II",
    "Purple-I",
    "Brown-III",
    "Brown-II",
    "Brown-I",
    "Black",
  ]),
});
