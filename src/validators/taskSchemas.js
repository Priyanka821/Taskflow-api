import { z } from 'zod';

// A task's editable text content.
const taskText = z
  .string({ required_error: 'Task text is required' })
  .trim()
  .min(1, 'Task text cannot be empty')
  .max(255, 'Task text must be 255 characters or fewer');

export const createTaskSchema = z.object({
  text: taskText,
});

export const updateTaskSchema = z
  .object({
    text: taskText.optional(),
    completed: z.boolean().optional(),
  })
  .refine((data) => data.text !== undefined || data.completed !== undefined, {
    message: 'Provide at least one field to update (text or completed)',
  });

export const idParamSchema = z.object({
  id: z
    .string()
    .regex(/^\d+$/, 'Task id must be a positive integer')
    .transform(Number),
});
