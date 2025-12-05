import { NextResponse } from 'next/server'
import { Resend } from 'resend'
import { ContactEmailTemplate } from '@/components/contact/email-template'
import { type ContactEmailTemplateProps } from '@/types'

export const runtime = 'edge'
export const dynamic = 'force-dynamic'

const resend = new Resend(process.env.RESEND_API_KEY)

export async function POST(request: Request) {
  const { firstName, lastName, email, message } =
    (await request.json()) as ContactEmailTemplateProps

  try {
    const fromAddress =
      process.env.RESEND_FROM || "S M SUJAN <onboarding@resend.dev>";
    const toAddress = process.env.CONTACT_TO || "smsujon50@gmail.com";
    const { data, error } = await resend.emails.send({
      from: fromAddress,
      to: toAddress,
      subject: "Message from contact form",
      react: ContactEmailTemplate({
        firstName,
        lastName,
        email,
        message,
      }),
    });

    if (error) {
      return NextResponse.json(
        { message: "Error sending email", error },
        { status: 500 }
      );
    }

    return NextResponse.json({ message: data }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ message: error }, { status: 500 });
  }
}
