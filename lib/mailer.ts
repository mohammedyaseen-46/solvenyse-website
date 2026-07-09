import nodemailer from "nodemailer";

/**
 * Email transporter, built from SMTP settings in .env.local.
 *
 * Works with Gmail (see README.md "Contact form backend setup" for how
 * to generate a Gmail App Password) or any other SMTP provider — just
 * change the env vars, the code doesn't need to change.
 */
export function getMailTransporter() {
  const { EMAIL_HOST, EMAIL_PORT, EMAIL_USER, EMAIL_PASS } = process.env;

  if (!EMAIL_HOST || !EMAIL_PORT || !EMAIL_USER || !EMAIL_PASS) {
    throw new Error(
      "Email environment variables are missing. Add EMAIL_HOST, EMAIL_PORT, EMAIL_USER, and EMAIL_PASS to .env.local — see README.md."
    );
  }

  return nodemailer.createTransport({
    host: EMAIL_HOST,
    port: Number(EMAIL_PORT),
    secure: Number(EMAIL_PORT) === 465, // true for port 465, false for 587
    auth: {
      user: EMAIL_USER,
      pass: EMAIL_PASS,
    },
  });
}
