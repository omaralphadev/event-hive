import {z} from 'zod'

export const signUpUserSchema = z.object({
    name: z.string(),
    email: z.email(),
    password: z.string(),
    role: z.string()
});

export const loginUserSchema = z.object({
    email: z.email(),
    password:z.string()
});


