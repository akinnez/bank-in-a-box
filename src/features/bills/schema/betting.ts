import { ErrorMessages } from "@/lib/constants";
import z from "zod";

export const bettingSchema = z.object({
  accountId: z
    .string()
    .min(1, {
      message: ErrorMessages.required('Account ID'),
    })
    .regex(/^[0-9]+$/, {
      message: "Smartcard Number must contain only numbers",
    }),
});

export type bettingType = z.infer<typeof bettingSchema>;
