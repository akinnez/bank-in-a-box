import { z } from 'zod';

export const userSchema = z.object({
  firstName: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  age: z.number().min(18, 'You must be at least 18').optional(),
});

// Infer the TypeScript type directly from the schema
export type UserSchema = z.infer<typeof userSchema>;