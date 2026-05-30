import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST || 'smtp.gmail.com',
  port: parseInt(process.env.EMAIL_PORT || '587'),
  secure: process.env.EMAIL_PORT === '465',
  auth: {
    user: process.env.EMAIL_USER || '',
    pass: process.env.EMAIL_PASS || '',
  },
});

/**
 * Sends notification email to Admin and receipt confirmation to Submitting User
 */
export async function sendInquiryEmails({ name, email, phone, eventType, message }) {
  const adminEmail = process.env.ADMIN_EMAIL || process.env.EMAIL_USER || 'admin@aurelian.com';

  // 1. Email to Admin
  const adminMailOptions = {
    from: `"Aurelian Alerts" <${process.env.EMAIL_USER || 'no-reply@aurelian.com'}>`,
    to: adminEmail,
    subject: `👑 New Luxury Event Inquiry - ${name} (${eventType})`,
    html: `
      <div style="font-family: 'Georgia', serif; background-color: #0c0b09; color: #ede9e0; padding: 40px; border-radius: 8px; border: 1px solid #d4af37;">
        <h2 style="color: #d4af37; border-bottom: 1px solid #d4af37; padding-bottom: 10px; font-family: 'Times New Roman', serif;">👑 AURELIAN Luxury Curation Inquiry</h2>
        <p>You have received a new luxury event inquiry from the website contact form.</p>
        <table style="width: 100%; border-collapse: collapse; margin-top: 20px; color: #ede9e0;">
          <tr>
            <td style="padding: 10px; font-weight: bold; width: 30%; border-bottom: 1px solid #222;">Name:</td>
            <td style="padding: 10px; border-bottom: 1px solid #222;">${name}</td>
          </tr>
          <tr>
            <td style="padding: 10px; font-weight: bold; border-bottom: 1px solid #222;">Email:</td>
            <td style="padding: 10px; border-bottom: 1px solid #222;"><a href="mailto:${email}" style="color: #d4af37;">${email}</a></td>
          </tr>
          <tr>
            <td style="padding: 10px; font-weight: bold; border-bottom: 1px solid #222;">Phone:</td>
            <td style="padding: 10px; border-bottom: 1px solid #222;">${phone}</td>
          </tr>
          <tr>
            <td style="padding: 10px; font-weight: bold; border-bottom: 1px solid #222;">Event Category:</td>
            <td style="padding: 10px; border-bottom: 1px solid #222;">${eventType}</td>
          </tr>
          <tr>
            <td style="padding: 10px; font-weight: bold; vertical-align: top;">Vision / Message:</td>
            <td style="padding: 10px;">${message.replace(/\n/g, '<br>')}</td>
          </tr>
        </table>
        <div style="margin-top: 30px; text-align: center;">
          <p style="font-size: 12px; color: rgba(255, 255, 255, 0.4); margin-bottom: 15px;">Please log in to your dashboard to manage services and inquiries.</p>
        </div>
      </div>
    `,
  };

  // 2. Email to User (Confirmation)
  const userMailOptions = {
    from: `"AURELIAN Events" <${process.env.EMAIL_USER || 'no-reply@aurelian.com'}>`,
    to: email,
    subject: `✨ Journey Initiated with AURELIAN | Luxury Event Management`,
    html: `
      <div style="font-family: 'Georgia', serif; background-color: #0c0b09; color: #ede9e0; padding: 40px; border-radius: 8px; border: 1px solid rgba(212, 175, 55, 0.2);">
        <div style="text-align: center; margin-bottom: 30px;">
          <h1 style="color: #d4af37; font-size: 32px; letter-spacing: 4px; margin: 0; font-family: 'Times New Roman', serif;">AURELIAN</h1>
          <p style="color: rgba(237, 233, 224, 0.5); font-size: 10px; letter-spacing: 6px; text-transform: uppercase; margin-top: 5px;">Luxury Event Management</p>
        </div>
        
        <p style="font-size: 16px; line-height: 1.8;">Dear ${name},</p>
        
        <p style="font-size: 16px; line-height: 1.8;">Thank you for initiating your journey with AURELIAN. We have successfully received your inquiry regarding curation for your upcoming <strong>${eventType}</strong>.</p>
        
        <p style="font-size: 16px; line-height: 1.8; font-style: italic; color: #d4af37; padding: 15px; border-left: 2px solid #d4af37; background-color: rgba(212, 175, 55, 0.05);">
          "We orchestrate every detail with cinematic precision and ethereal elegance, ensuring your unique story is told through timeless aesthetics."
        </p>
        
        <p style="font-size: 16px; line-height: 1.8;">Our luxury event concierge team is currently reviewing your vision. A curation specialist will reach out to you within 24 hours to schedule an initial private consultation.</p>
        
        <p style="font-size: 16px; line-height: 1.8;">Here is a transcript of your submitted details:</p>
        <blockquote style="margin: 20px 0; padding: 15px 20px; background-color: rgba(255, 255, 255, 0.02); border-radius: 4px; font-size: 14px; border: 1px solid rgba(255, 255, 255, 0.05); color: #c5c2bb; font-style: italic;">
          "${message.replace(/\n/g, '<br>')}"
        </blockquote>
        
        <p style="font-size: 16px; line-height: 1.8; margin-top: 40px;">Warmest regards,</p>
        <p style="font-size: 16px; line-height: 1.2; font-weight: bold; color: #d4af37;">The Aurelian Concierge</p>
        <p style="font-size: 10px; color: rgba(255, 255, 255, 0.3); margin-top: 40px; border-top: 1px solid rgba(255, 255, 255, 0.1); padding-top: 20px; text-align: center; letter-spacing: 2px; text-transform: uppercase;">
          © 2026 Aurelian Events. All rights reserved. Confidential and Elite Event Design.
        </p>
      </div>
    `,
  };

  try {
    // If SMTP credentials aren't set in .env.local, skip sending and just log to server
    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
      console.log('----------------------------------------------------');
      console.log('EMAIL SIMULATION TRIGGERED (SMTP credentials not set)');
      console.log(`To: ${email}`);
      console.log(`Inquiry Subject: ${eventType} Curation`);
      console.log('----------------------------------------------------');
      return true;
    }
    
    await transporter.sendMail(adminMailOptions);
    await transporter.sendMail(userMailOptions);
    console.log(`Inquiry confirmation email sent successfully to ${email}.`);
    return true;
  } catch (error) {
    console.error('Email Dispatch Warning:', error);
    // Don't fail the request if just the email fails, database saving is priority
    return false;
  }
}
