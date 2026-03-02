import { ErrorMessages } from "@/components/constants/ErrorMessages";
import z from "zod";

export const kycBvnVerifySchema = z.object({
  bvn: z
    .string()
    .min(11, { message: ErrorMessages.required("BVN") })
    .max(11, { message: "BVN must be at most 11 characters" })
    .regex(/^\d+$/, { message: "BVN must be a number" }),
  phone: z
    .string()
    .min(10, { message: ErrorMessages.required("Phone Number") })
    .max(11, { message: "Phone Number must be at most 11 characters" })
    .regex(/^\d+$/, { message: "Phone Number must be a number" }),
  dateOfBirth: z
    .string()
    .min(1, { message: ErrorMessages.required("Date of Birth") }),
});

export const kycNinVerifySchema = z.object({
  nin: z
    .string()
    .min(11, { message: ErrorMessages.required("NIN") })
    .max(11, { message: "NIN must be at most 11 characters" })
    .regex(/^\d+$/, { message: "NIN must be a number" }),
  phone: z
    .string()
    .min(10, { message: ErrorMessages.required("Phone Number") })
    .max(11, { message: "Phone Number must be at most 11 characters" })
    .regex(/^\d+$/, { message: "Phone Number must be a number" }),
  dateOfBirth: z
    .string()
    .min(1, { message: ErrorMessages.required("Date of Birth") }),
});
