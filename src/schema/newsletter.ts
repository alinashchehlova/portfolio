import z from "zod";

export const NewsletterSchema = z.object({
  email: z.email("Enter a valid email"),
});

export type NewsletterForm = z.infer<typeof NewsletterSchema>;
