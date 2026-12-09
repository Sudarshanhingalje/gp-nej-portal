import { z } from 'zod';

const localizedFieldSchema = z.object({
  mr: z.string().min(1),
  en: z.string().optional(),
  hi: z.string().optional(),
});

export const noticeItemSchema = z.object({
  id: z.string().min(1),
  date: z.string().min(1),
  category: z.enum(['notice', 'circular', 'form']),
  isSample: z.boolean().optional(),
  title: localizedFieldSchema,
  referenceNo: z.string().min(1),
});

export const noticesListSchema = z.array(noticeItemSchema);
