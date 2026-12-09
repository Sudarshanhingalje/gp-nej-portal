import { z } from 'zod';

export const complaintSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(3, 'contact:errNameRequired')
    .max(80, 'contact:errNameRequired'),
  phone: z
    .string()
    .trim()
    .regex(/^[6-9]\d{9}$/, 'contact:errPhoneInvalid'),
  email: z
    .string()
    .trim()
    .email('contact:errEmailInvalid')
    .optional()
    .or(z.literal('')),
  category: z.enum(
    ['water', 'sanitation', 'roads', 'drain', 'streetlight', 'public', 'tax', 'cert', 'schemes', 'other'],
    { error: 'contact:errCategory' }
  ),
  ward: z.enum(['1', '2', '3', '4', '5', '6'], {
    error: 'contact:errWard',
  }),
  location: z.string().trim().max(120).optional(),
  details: z
    .string()
    .trim()
    .min(10, 'contact:errDetails')
    .max(500, 'contact:errDetails'),
});
