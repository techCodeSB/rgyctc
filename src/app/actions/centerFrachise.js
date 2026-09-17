'use server'

import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 465,
  secure: true,
  auth: {
    user: "souravbishai58558@gmail.com",
    pass: "sxxq ycyi zidx cvri",
  },
});

const buildEmailHtml = (fields) => `
<div style="font-family: 'Segoe UI', Arial, sans-serif; background:#f4f6f8; padding:40px 0;">
  <table width="100%" cellpadding="0" cellspacing="0" style="max-width:600px; margin:0 auto; background:#ffffff; border-radius:8px; overflow:hidden; box-shadow:0 2px 8px rgba(0,0,0,0.08);">
    <tr>
      <td style="background:#1e293b; padding:24px 32px;">
        <h2 style="color:#ffffff; margin:0; font-size:20px;">New Franchise Enquiry</h2>
      </td>
    </tr>
    <tr>
      <td style="padding:32px;">
        <table width="100%" cellpadding="0" cellspacing="0">
          <tr><td style="padding:8px 0; color:#64748b; font-size:13px; width:120px;">Name</td><td style="padding:8px 0; color:#0f172a; font-size:14px;">${fields.name}</td></tr>
          <tr><td style="padding:8px 0; color:#64748b; font-size:13px;">Email</td><td style="padding:8px 0; color:#0f172a; font-size:14px;">${fields.email}</td></tr>
          <tr><td style="padding:8px 0; color:#64748b; font-size:13px;">Phone</td><td style="padding:8px 0; color:#0f172a; font-size:14px;">${fields.phone}</td></tr>
          <tr><td style="padding:8px 0; color:#64748b; font-size:13px;">City</td><td style="padding:8px 0; color:#0f172a; font-size:14px;">${fields.city}</td></tr>
          <tr><td style="padding:8px 0; color:#64748b; font-size:13px;">State</td><td style="padding:8px 0; color:#0f172a; font-size:14px;">${fields.homeState}</td></tr>
          <tr><td style="padding:8px 0; color:#64748b; font-size:13px;">Subject</td><td style="padding:8px 0; color:#0f172a; font-size:14px;">${fields.subject}</td></tr>
        </table>
        <div style="margin-top:20px; padding:16px; background:#f8fafc; border-left:3px solid #3b82f6; border-radius:4px;">
          <p style="margin:0 0 6px 0; color:#64748b; font-size:13px;">Message</p>
          <p style="margin:0; color:#0f172a; font-size:14px; line-height:1.5; white-space:pre-wrap;">${fields.message}</p>
        </div>
      </td>
    </tr>
    <tr>
      <td style="background:#f1f5f9; padding:16px 32px; text-align:center;">
        <p style="margin:0; color:#94a3b8; font-size:12px;">This enquiry was submitted via the website franchise form.</p>
      </td>
    </tr>
  </table>
</div>`;

export async function submitFranchiseRequest(prevState, formData) {
  const fields = {
    name: formData.get('name')?.trim(),
    email: formData.get('email')?.trim(),
    phone: formData.get('phone')?.trim(),
    city: formData.get('city')?.trim(),
    homeState: formData.get('home_state')?.trim(),
    subject: formData.get('subject')?.trim(),
    message: formData.get('message')?.trim(),
  };

  for (const [key, value] of Object.entries(fields)) {
    if (!value) return { success: false, error: `Missing field: ${key}` };
  }
  if (!/^\S+@\S+\.\S+$/.test(fields.email)) return { success: false, error: 'Invalid email' };
  if (!/^\d{10}$/.test(fields.phone)) return { success: false, error: 'Phone must be 10 digits' };

  try {
    await transporter.sendMail({
      from: `"Website Enquiry" <${process.env.SMTP_USER}>`,
      to: "souravbishai58558@gmail.com",
      replyTo: fields.email,
      subject: `New Franchise Enquiry: ${fields.subject}`,
      html: buildEmailHtml(fields),
    });
    return { success: true, error: null };
  } catch (err) {
    console.log(err)
    return { success: false, error: 'Failed to send message. Try again.' };
  }
}