import { ErrorMessages } from "@/lib/constants";
import z from "zod";

export const transferFundchema = z.object({
  amount: z.string().min(1, {message: ErrorMessages.required("Card Type")}).regex(/^[0-9]+$/, { message: "Amount must contain only numbers" })
}); 
