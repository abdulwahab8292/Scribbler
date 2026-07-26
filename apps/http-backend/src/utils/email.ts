import { Resend } from "resend";
import { envVariables } from "../config/env.js";

const resend = new Resend(envVariables.RESEND_API_KEY);

export async function sendOtpEmail(to: string, otp: string): Promise<void> {
  await resend.emails.send({
    from: envVariables.EMAIL_FROM,
    to,
    subject: "Your verification code",
    text: `Your verification code is: ${otp}\n\nIt expires in 10 minutes.`,
  });
}
