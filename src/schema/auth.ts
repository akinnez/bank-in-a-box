import z from "zod";
import { ErrorMessages } from "../components/constants/ErrorMessages";

export const signupPersonalSchema = z.object({
  firstName: z.string().min(1, {message: ErrorMessages.required("First Name")}),
  lastName: z.string().min(1, {message: ErrorMessages.required("Last Name")}),
 phone:z.string().min(10, { message: "Phone number must be at least digits long" }),
  referralCode:z.string().optional(),
 password: z.string()
    .min(8, { message: "Password must be at least 8 characters long" })
   .regex(/[a-z]/, { message: "Password must contain at least one lowercase letter" })
    .regex(/[A-Z]/, { message: "Password must contain at least one uppercase letter" })
    .regex(/[0-9]/, { message: "Password must contain at least one number" })
    .regex(/[^a-zA-Z0-9]/, { message: "Password must contain at least one special character" })
});

export const PinSchema = z.object({
  pin: z.string().regex(/^\d{6}$/, "PIN must be exactly 6 digits."),
});
