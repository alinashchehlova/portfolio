import { z } from "zod";
import { resend } from "@/lib/resend";

export const NewsletterSchema = z.object({
  email: z.email(),
});

export type NewsletterForm = z.infer<typeof NewsletterSchema>;

export async function POST(request: Request) {
  try {
    const body = NewsletterSchema.parse(await request.json());

    const { data, error } = await resend.contacts.create({
      email: body.email,
      unsubscribed: false,
      segments: [{ id: import.meta.env.VITE_RESEND_NEWSLETTER_SEGMENT_ID! }],
    });

    if (error) {
      console.error(error);

      return Response.json({ error: "Subscription failed." }, { status: 400 });
    }

    return Response.json({ data }, { status: 201 });
  } catch (err) {
    if (err instanceof z.ZodError) {
      return Response.json(
        { error: "Invalid email address." },
        { status: 400 },
      );
    }

    return Response.json(
      { error: "An unexpected error occurred." },
      { status: 500 },
    );
  }
}
