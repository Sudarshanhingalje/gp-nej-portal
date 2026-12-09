import { z } from 'zod';

export const loginSchema = z.object({
  role: z.enum(['sarpanch', 'gramsevak', 'clerk', 'superadmin'], {
    error: 'admin:errRole',
  }),
  username: z
    .string()
    .trim()
    .min(2, 'admin:errUsername')
    .max(30, 'admin:errUsername')
    .regex(/^[a-zA-Z0-9_]+$/, 'admin:errUsername'),
  password: z
    .string()
    .min(2, 'admin:errPassword')
    .max(64, 'admin:errPassword'),
});
