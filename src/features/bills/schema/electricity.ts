import { ErrorMessages } from "@/lib/constants";
import z from "zod";

export const electricitySchema = z.object({
   meterNumber: z.string()
    .min(11, { message: "Meter Number must be at least 10 characters long" })
    .regex(/^[0-9]+$/, { message: "Meter Number must contain only numbers" }),
    customerName: z.string()
    .min(1, { message: ErrorMessages.required('Customer Name') }),
    meterType: z.string()
    .min(1, { message: ErrorMessages.required('Meter Type') }),
});

export type electricityType = z.infer<typeof electricitySchema>