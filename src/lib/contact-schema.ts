import { z } from 'zod';

export const contactTopics = ['general', 'gift-certificates', 'feedback', 'careers'] as const;
export type ContactTopic = (typeof contactTopics)[number];

/**
 * Shared by the client form and the API route. Error messages are i18n keys resolved in the UI.
 * The form intentionally has no field for symptoms or medical history.
 */
export const contactSchema = z.object({
  name: z.string().trim().min(2, 'nameRequired').max(80, 'nameTooLong'),
  email: z.string().trim().max(120, 'emailInvalid').pipe(z.email('emailInvalid')),
  phone: z
    .string()
    .trim()
    .max(25, 'phoneInvalid')
    .regex(/^[\d\s()+.-]*$/, 'phoneInvalid')
    .optional()
    .or(z.literal('')),
  topic: z.enum(contactTopics, { message: 'topicRequired' }),
  message: z.string().trim().min(10, 'messageTooShort').max(1200, 'messageTooLong'),
  // Spam protection: a honeypot field real visitors never see, and the time the form was rendered.
  website: z.string().max(0, 'spam').optional().or(z.literal('')),
  startedAt: z.number().int().positive(),
  locale: z.enum(['en', 'es', 'zh-CN']).default('en'),
});

export type ContactInput = z.infer<typeof contactSchema>;

/** Submissions faster than this are almost certainly bots. */
export const MIN_FILL_MS = 2500;
