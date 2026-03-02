import { ErrorMessages } from "@/lib/constants";
import z from "zod";

export const newCardSchema = z.object({
  
  cardType: z.string().min(1, {message: ErrorMessages.required("Card Type")}),
}); 
