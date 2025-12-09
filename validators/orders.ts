import { z } from "zod";

export const createOrderSchema = z.object({
  userId: z.number().int().positive(),
  productId: z.number().int().positive(),
  description: z.string().min(1).max(255),
});
