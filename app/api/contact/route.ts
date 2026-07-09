import { NextResponse } from "next/server";
import { z } from "zod";
import { getMongoClientPromise } from "@/lib/mongodb";
import { getMailTransporter } from "@/lib/mailer";
import { siteConfig } from "@/lib/site-config";

// Same validation rules as the client-side form in ContactForm.tsx —
// server-side validation is what actually protects the database, since
// client-side checks can always be bypassed.
const contactSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().optional().or(z.literal("")),
  company: z.string().optional().or(z.literal("")),
  service: z.string().min(1),
  message: z.string().min(10),
});

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed.", issues: parsed.error.flatten() },
      { status: 422 }
    );
  }

  const data = parsed.data;
  const submittedAt = new Date();

  // 1. Save the submission to MongoDB first — this is the source of truth.
  // If this fails, we tell the user and stop (no point emailing a lead
  // we didn't manage to record).
  try {
    const client = await getMongoClientPromise();
    const db = client.db(process.env.MONGODB_DB || "solvenys");
    await db.collection("contact_submissions").insertOne({ ...data, submittedAt });
  } catch (err) {
    console.error("MongoDB insert failed:", err);
    return NextResponse.json(
      { error: "We couldn't save your message right now. Please try again shortly, or email us directly." },
      { status: 500 }
    );
  }

  // 2. Send an email notification. This is best-effort: the submission is
  // already safely stored above, so an email hiccup shouldn't make the
  // form look like it failed to the person filling it out.
  try {
    const transporter = getMailTransporter();
    await transporter.sendMail({
      from: `"Solvenys Website" <${process.env.EMAIL_USER}>`,
      to: siteConfig.contact.email,
      replyTo: data.email,
      subject: `New inquiry from ${data.name} — ${data.service}`,
      text: [
        `Name: ${data.name}`,
        `Email: ${data.email}`,
        `Phone: ${data.phone || "—"}`,
        `Company: ${data.company || "—"}`,
        `Service interested in: ${data.service}`,
        "",
        "Message:",
        data.message,
      ].join("\n"),
    });
  } catch (err) {
    console.error("Email notification failed (submission was still saved to MongoDB):", err);
  }

  return NextResponse.json({ success: true });
}