import {z}  from 'zod';

export const UserSchema = z.object({
    id: z.string().uuid(),
    name: z.string().min(2).max(100),
    email: z.string().email(),
    username: z.string().min(3).max(30),
    age: z.number().min(0).optional(),
});

export type User = z.infer<typeof UserSchema>;