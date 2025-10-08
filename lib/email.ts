import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

const FROM_EMAIL = process.env.SITE_ADMIN_EMAIL || "noreply@example.com";
const SITE_NAME = process.env.SITE_NAME || "Ganesh Motors - Premium Car Dealer";

export async function sendLeadNotificationToAdmin(lead: {
  name: string;
  email: string;
  phone: string;
  message?: string;
  carTitle?: string;
  preferredAt?: string;
}) {
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #2563eb;">New Lead Received</h2>
      <p>You have received a new inquiry from your website.</p>
      
      <div style="background: #f3f4f6; padding: 20px; border-radius: 8px; margin: 20px 0;">
        <h3 style="margin-top: 0;">Customer Details:</h3>
        <p><strong>Name:</strong> ${lead.name}</p>
        <p><strong>Email:</strong> ${lead.email}</p>
        <p><strong>Phone:</strong> ${lead.phone}</p>
        ${lead.carTitle ? `<p><strong>Interested in:</strong> ${lead.carTitle}</p>` : ""}
        ${lead.preferredAt ? `<p><strong>Preferred Date/Time:</strong> ${lead.preferredAt}</p>` : ""}
        ${lead.message ? `<p><strong>Message:</strong><br/>${lead.message}</p>` : ""}
      </div>
      
      <p style="color: #6b7280; font-size: 14px;">
        Please respond to this inquiry as soon as possible.
      </p>
    </div>
  `;

  try {
    await resend.emails.send({
      from: FROM_EMAIL,
      to: process.env.SITE_ADMIN_EMAIL || FROM_EMAIL,
      subject: `New Lead: ${lead.name} - ${lead.carTitle || "General Inquiry"}`,
      html,
    });
  } catch (error) {
    console.error("Error sending admin notification:", error);
    // Don't throw - we don't want to fail the lead submission if email fails
  }
}

export async function sendLeadConfirmationToCustomer(lead: {
  name: string;
  email: string;
  carTitle?: string;
}) {
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #2563eb;">Thank You for Your Inquiry</h2>
      <p>Dear ${lead.name},</p>
      
      <p>Thank you for your interest in ${lead.carTitle || "our vehicles"}. We have received your inquiry and will get back to you shortly.</p>
      
      <div style="background: #f3f4f6; padding: 20px; border-radius: 8px; margin: 20px 0;">
        <p>Our team will review your request and contact you within 24 hours to discuss your requirements and schedule a test drive if you're interested.</p>
      </div>
      
      <p>If you have any immediate questions, please feel free to call us or reply to this email.</p>
      
      <p>Best regards,<br/>
      <strong>${SITE_NAME}</strong></p>
      
      <hr style="margin: 30px 0; border: none; border-top: 1px solid #e5e7eb;" />
      
      <p style="color: #6b7280; font-size: 12px;">
        This is an automated confirmation email. Please do not reply directly to this message.
      </p>
    </div>
  `;

  try {
    await resend.emails.send({
      from: FROM_EMAIL,
      to: lead.email,
      subject: `Thank you for contacting ${SITE_NAME}`,
      html,
    });
  } catch (error) {
    console.error("Error sending customer confirmation:", error);
    // Don't throw - we don't want to fail the lead submission if email fails
  }
}

export async function sendTestDriveConfirmation(lead: {
  name: string;
  email: string;
  carTitle: string;
  preferredAt: string;
}) {
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #2563eb;">Test Drive Request Received</h2>
      <p>Dear ${lead.name},</p>
      
      <p>We have received your test drive request for the <strong>${lead.carTitle}</strong>.</p>
      
      <div style="background: #f3f4f6; padding: 20px; border-radius: 8px; margin: 20px 0;">
        <h3 style="margin-top: 0;">Requested Details:</h3>
        <p><strong>Vehicle:</strong> ${lead.carTitle}</p>
        <p><strong>Preferred Date/Time:</strong> ${lead.preferredAt}</p>
      </div>
      
      <p>Our team will confirm the appointment and send you the details shortly. Please ensure you bring a valid driver's license.</p>
      
      <p>Best regards,<br/>
      <strong>${SITE_NAME}</strong></p>
    </div>
  `;

  try {
    await resend.emails.send({
      from: FROM_EMAIL,
      to: lead.email,
      subject: `Test Drive Request Confirmation - ${lead.carTitle}`,
      html,
    });
  } catch (error) {
    console.error("Error sending test drive confirmation:", error);
  }
}
