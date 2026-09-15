import nodemailer from "nodemailer";
import { NextResponse } from "next/server";

export async function POST(req) {
    try {
        const { name, email, subject, message } = await req.json();

        if ([name, email, subject, message].some(f => !f || f === "")) {
            return NextResponse.json({ success: false, err: "All fields are required" }, { status: 400 });
        }

        const transporter = nodemailer.createTransport({
            host: "smtp.gmail.com",
            port: 465,
            secure: true,
            auth: {
                user: "souravbishai58558@gmail.com",
                pass: "sxxq ycyi zidx cvri",
            },
        });

        const html = `
        <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 600px; margin: auto; background: #f4f6f8; padding: 30px;">
          <div style="background: #ffffff; border-radius: 10px; overflow: hidden; box-shadow: 0 2px 10px rgba(0,0,0,0.08);">
            <div style="background: #111827; padding: 20px 30px;">
              <h2 style="color: #fff; margin: 0; font-size: 18px;">New Contact Form Submission</h2>
            </div>
            <div style="padding: 30px;">
              <table style="width: 100%; border-collapse: collapse; font-size: 14px; color: #374151;">
                <tr>
                  <td style="padding: 8px 0; font-weight: 600; width: 90px;">Name</td>
                  <td style="padding: 8px 0;">${name}</td>
                </tr>
                <tr>
                  <td style="padding: 8px 0; font-weight: 600;">Email</td>
                  <td style="padding: 8px 0;">${email}</td>
                </tr>
                <tr>
                  <td style="padding: 8px 0; font-weight: 600;">Subject</td>
                  <td style="padding: 8px 0;">${subject}</td>
                </tr>
              </table>
              <div style="margin-top: 20px; padding: 15px; background: #f9fafb; border-left: 3px solid #111827; border-radius: 4px;">
                <p style="margin: 0; color: #374151; line-height: 1.6; white-space: pre-wrap;">${message}</p>
              </div>
            </div>
            <div style="background: #f9fafb; padding: 15px 30px; text-align: center;">
              <p style="margin: 0; font-size: 12px; color: #9ca3af;">Sent from your website contact form</p>
            </div>
          </div>
        </div>`;

        await transporter.sendMail({
            from: `"${name}" <${"souravbishai58558@gmail.com"}>`,
            to: "souravbishai58558@gmail.com",
            replyTo: email,
            subject: `New Contact: ${subject}`,
            html,
        });

        return NextResponse.json({ success: true }, { status: 200 });

    } catch (err) {
        console.error(err);
        return NextResponse.json({ success: false, err: "Something went wrong" }, { status: 500 });
    }
}