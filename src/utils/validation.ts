import { z } from 'zod';

export const taskSchema = z.object({
  id: z.string(),
  title: z.string().min(1, 'Title is required'),
  description: z.string().optional(),
  dueDate: z.string().optional(),
  completed: z.boolean(),
});

export type TaskFormData = z.infer<typeof taskSchema>;