import { ErrorMessages } from "@/lib/constants";
import z from "zod";

export const loginWithEmailSchema = z.object({
  email: z.email()
  .min(1, {message: ErrorMessages.required("Email")})
  .regex(/^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/,{error:ErrorMessages.invalidEmail, abort:true}),
 password: z
 .string()
    .min(8, { message: "Password must be at least 8 characters long" })
    .regex(/[A-Z]/, { message: "Password must contain at least one uppercase letter" })
    .regex(/[a-z]/, { message: "Password must contain at least one lowercase letter" })
    .regex(/[0-9]/, { message: "Password must contain at least one number" })
    .regex(/[^a-zA-Z0-9]/, { message: "Password must contain at least one special character" })
});

export const loginWithPhoneSchema = z.object({
  phone: z.string()
    .min(10, { message: "Phone number must be at least 10 characters long" })
    .regex(/^[0-9]+$/, { message: "Phone number must contain only numbers" }),
  password: z.string()
    .min(8, { message: "Password must be at least 8 characters long" })
    .regex(/[A-Z]/, { message: "Password must contain at least one uppercase letter" })
    .regex(/[a-z]/, { message: "Password must contain at least one lowercase letter" })
    .regex(/[0-9]/, { message: "Password must contain at least one number" })
    .regex(/[^a-zA-Z0-9]/, { message: "Password must contain at least one special character" })
});

export const phoneSchema = z.object({
   phone: z.string()
    .min(10, { message: "Phone number must be at least 10 characters long" })
    .regex(/^[0-9]+$/, { message: "Phone number must contain only numbers" }),
});

export const amountSchema = z.object({
   amount: z.string()
    .min(1, { message: "Amount number must be at least one number" })
    .regex(/^[0-9]+$/, { message: "Amount number must contain only numbers" }),
});

export const passwordSchema = z.object({
 password: z
 .string()
    .min(8, { message: "Password must be at least 8 characters long" })
    .regex(/[A-Z]/, { message: "Password must contain at least one uppercase letter" })
    .regex(/[a-z]/, { message: "Password must contain at least one lowercase letter" })
    .regex(/[0-9]/, { message: "Password must contain at least one number" })
    .regex(/[^a-zA-Z0-9]/, { message: "Password must contain at least one special character" })
});

export const EmailSchema = z.object({
  email: z
    .email({
      pattern: new RegExp(/^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/),
      abort: true,
      error: ErrorMessages.invalidEmail,
    })
    .min(1, { message: ErrorMessages.required("Email") }),
});