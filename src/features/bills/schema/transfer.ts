import { ErrorMessages } from "@/lib/constants";
import z from "zod";

export const transferSchema = z.object({
  accountName: z.string().min(1, {
    message: ErrorMessages.required("Account Name"),
  }),
  description: z.string().optional(),
  accountNumber: z
    .string()
    .min(1, {
      message: ErrorMessages.required("Account Number"),
    })
    .max(10, {
      message: "Account number must be 10 characters",
    })
    .regex(/^[0-9]+$/, {
      message: "Account Number must contain only numbers",
    }),
});

export type transferType = z.infer<typeof transferSchema>;
