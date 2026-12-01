import { z } from "zod";

export const createEventRequestSchema = z.object({
    title: z.string(),
    description: z.string(),
    category: z.string(),
    date: z.string(),
    location: z.string(),
    total_seats: z.number(),
    price: z.number()
});


export const eventIdSchema = z.object({
    id: z.string()
        .regex(/^\d+$/, "ID must contain only numbers")
        .transform(Number)
        .refine(Number.isSafeInteger, "ID is too large")
        .refine((id) => id > 0, "ID must be a positive number")
});
