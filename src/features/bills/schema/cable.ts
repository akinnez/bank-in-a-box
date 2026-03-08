import { ErrorMessages } from "@/lib/constants";
import z from "zod";

export const cableTVSchema = z.object({
   smartCardNumber: z.string()
    .min(11, { message: "Smartcard Number must be at least 10 characters long" })
    .regex(/^[0-9]+$/, { message: "Smartcard Number must contain only numbers" })
});

export type cableTVType = z.infer<typeof cableTVSchema>