import nodemailer from 'nodemailer';
import { NextRequest, NextResponse } from 'next/server';

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

export async function POST(request: NextRequest) {
  try {
    const { name, email, message } = await request.json();

    if (!process.env.EMAIL_USER || !process.env.EMAIL_APP_PASSWORD) {
      return NextResponse.json(
        { error: 'Email service is not configured. Please set EMAIL_USER and EMAIL_APP_PASSWORD in environment variables.' },
        { status: 500 }
      );
    }

    if (!name || !email || !message) {
      return NextResponse.json({ error: 'Please fill all fields before sending.' }, { status: 400 });
    }

    if (name.length > 100 || message.length > 2000) {
      return NextResponse.json({ error: 'Input too long.' }, { status: 400 });
    }

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeMessage = escapeHtml(message);

    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_APP_PASSWORD,
      },
    });

    await transporter.verify();

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER,
      subject: `Portfolio Inquiry from ${safeName}`,
      html: `
        <div style="font-family: 'Plus Jakarta Sans', Arial, sans-serif; max-width: 640px; margin: 0 auto; color: #0f172a; padding: 24px; border: 1px solid #e2e8f0; border-radius: 16px;">
          <h2 style="margin: 0 0 16px; color: #e11d48;">New Portfolio Inquiry</h2>
          <p style="margin: 6px 0;"><strong>Name:</strong> ${safeName}</p>
          <p style="margin: 6px 0;"><strong>Email:</strong> ${safeEmail}</p>
          <p style="margin: 14px 0 6px;"><strong>Message:</strong></p>
          <p style="margin: 0; white-space: pre-line; color: #334155;">${safeMessage}</p>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);

    const responseMail = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: 'Thank you for reaching out | M Yasir Arafath',
      html: `
        <div style="font-family: 'Plus Jakarta Sans', Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 16px; overflow: hidden; border: 1px solid #e2e8f0;">
          <div style="background: linear-gradient(120deg, #e11d48, #7c3aed); padding: 28px 36px; text-align: center;">
            <h1 style="color: #ffffff; font-size: 22px; margin: 0; font-weight: 600;">Thanks for Reaching Out!</h1>
          </div>
          <div style="padding: 32px 36px; color: #334155;">
            <p style="font-size: 15px; line-height: 1.65; margin: 0 0 16px;">Hi ${safeName},</p>
            <p style="font-size: 15px; line-height: 1.65; margin: 0 0 16px;">Thank you for getting in touch. I've received your message and will respond within 24 hours.</p>
            <p style="font-size: 15px; line-height: 1.65; margin: 0 0 16px;">In the meantime, you can review my work on <a href="https://github.com/mdyasir1" style="color: #e11d48; text-decoration: underline;">GitHub</a> or connect on <a href="https://www.linkedin.com/in/mdyasirarafath/" style="color: #7c3aed; text-decoration: underline;">LinkedIn</a>.</p>
            <p style="font-size: 15px; line-height: 1.65; margin: 0;">Best regards,<br/><strong style="color: #0f172a;">M Yasir Arafath</strong><br/><span style="color: #64748b; font-size: 13px;">Software Developer</span></p>
          </div>
          <div style="background: #fafbfd; padding: 14px 36px; text-align: center; border-top: 1px solid #e2e8f0;">
            <p style="color: #64748b; font-size: 12px; margin: 0;">Hyderabad &amp; Vijayawada, India · mdyasir.me</p>
          </div>
        </div>
      `,
    };

    await transporter.sendMail(responseMail);

    return NextResponse.json({ success: true });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    console.error('Email send error:', error);
    return NextResponse.json({ error: `Failed to send email: ${message}` }, { status: 500 });
  }
}
