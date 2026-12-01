import {z} from 'zod';


export const bookingEventSchema = z.object({
    event_id: z.number(),
    tickets_booked: z.number()
});


export const bookingIdSchema = z.object({
    id: z.string()
        .regex(/^\d+$/, "ID must contain only numbers")
        .transform(Number)
        .refine(Number.isSafeInteger, "ID is too large")
        .refine((id) => id > 0, "ID must be a positive number")
});