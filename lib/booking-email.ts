import { readFile } from "node:fs/promises";
import path from "node:path";
import type { Attachment } from "resend";
import { absoluteUrl, siteConfig } from "@/lib/site";

type BookingEmailDetails = {
  referenceNumber: string;
  guestName: string;
  guestEmail: string;
  phone: string;
  packageName: string;
  checkinLabel: string;
  checkoutLabel: string;
  guests: number;
  totalLabel: string;
  notes: string;
};

type EmailBranding = {
  from: string;
  replyTo?: string;
};

function createEmailShell({
  preview,
  title,
  intro,
  body,
  footer,
}: {
  preview: string;
  title: string;
  intro: string;
  body: string;
  footer: string;
}) {
  return `
    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>${title}</title>
      </head>
      <body style="margin:0;padding:0;background-color:#f6f2ea;color:#2c2c2a;font-family:Arial,sans-serif;">
        <div style="display:none;max-height:0;overflow:hidden;opacity:0;">${preview}</div>
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#f6f2ea;padding:24px 12px;">
          <tr>
            <td align="center">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:680px;background-color:#ffffff;border:1px solid #d3d1c7;">
                <tr>
                  <td style="padding:28px 28px 18px;background:linear-gradient(135deg,#1c2a24 0%,#36513f 100%);">
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                      <tr>
                        <td valign="middle" style="width:72px;">
                          <img src="cid:cirok-logo" alt="Cirok Tagaytay logo" width="56" height="56" style="display:block;border:1px solid rgba(255,255,255,0.35);" />
                        </td>
                        <td valign="middle" style="padding-left:14px;color:#faf8f4;">
                          <div style="font-size:28px;line-height:1.05;font-family:Georgia,serif;">Cirok Tagaytay</div>
                          <div style="margin-top:4px;font-size:11px;letter-spacing:0.22em;text-transform:uppercase;color:#eaf3de;">Nature Resort</div>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
                <tr>
                  <td style="padding:28px;">
                    <div style="font-size:34px;line-height:1.05;color:#2c2c2a;font-family:Georgia,serif;">${title}</div>
                    <p style="margin:16px 0 0;font-size:16px;line-height:1.75;color:#5f5e5a;">${intro}</p>
                    ${body}
                    <div style="margin-top:28px;padding-top:18px;border-top:1px solid #d3d1c7;font-size:13px;line-height:1.8;color:#6a685f;">
                      ${footer}
                    </div>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      </body>
    </html>
  `.trim();
}

function createSummaryRows(details: BookingEmailDetails) {
  const rows = [
    ["Reference", details.referenceNumber],
    ["Guest", details.guestName],
    ["Email", details.guestEmail],
    ["Phone", details.phone],
    ["Package", details.packageName],
    ["Check-in", details.checkinLabel],
    ["Check-out", details.checkoutLabel],
    ["Guests", String(details.guests)],
    ["Total", details.totalLabel],
    ["Notes", details.notes],
  ];

  return rows
    .map(
      ([label, value]) => `
        <tr>
          <td style="padding:10px 14px;border-bottom:1px solid #ebe7de;font-size:12px;letter-spacing:0.16em;text-transform:uppercase;color:#7a786e;vertical-align:top;">${label}</td>
          <td style="padding:10px 14px;border-bottom:1px solid #ebe7de;font-size:15px;line-height:1.6;color:#2c2c2a;">${value}</td>
        </tr>
      `,
    )
    .join("");
}

export async function getBookingEmailBranding(): Promise<EmailBranding> {
  const resortEmail = process.env.RESORT_EMAIL?.trim() || "ciroktagaytay@gmail.com";
  const from =
    process.env.RESEND_FROM_EMAIL?.trim() ||
    "Cirok Tagaytay <onboarding@resend.dev>";
  const replyTo = process.env.RESEND_REPLY_TO?.trim() || resortEmail;

  return {
    from,
    replyTo,
  };
}

export async function getInlineLogoAttachment(): Promise<Attachment[]> {
  try {
    const logoPath = path.join(process.cwd(), "public", "logo.jpg");
    const content = await readFile(logoPath);

    return [
      {
        filename: "cirok-tagaytay-logo.jpg",
        content,
        contentType: "image/jpeg",
        inlineContentId: "cirok-logo",
      },
    ];
  } catch {
    return [];
  }
}

export function buildGuestBookingEmail(details: BookingEmailDetails) {
  const body = `
    <div style="margin-top:24px;padding:18px 20px;background-color:#f1efe8;border-left:4px solid #3b6d11;">
      <div style="font-size:12px;letter-spacing:0.2em;text-transform:uppercase;color:#3b6d11;">Booking Request Received</div>
      <div style="margin-top:8px;font-size:15px;line-height:1.7;color:#5f5e5a;">
        Your request is now in our system. Our team will review availability and follow up with confirmation details and next steps.
      </div>
    </div>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:24px;border:1px solid #e3dfd5;border-collapse:collapse;">
      ${createSummaryRows(details)}
    </table>
    <div style="margin-top:24px;padding:20px;background-color:#faf8f4;border:1px solid #e3dfd5;">
      <div style="font-size:12px;letter-spacing:0.2em;text-transform:uppercase;color:#7a786e;">Need help?</div>
      <p style="margin:10px 0 0;font-size:15px;line-height:1.7;color:#5f5e5a;">
        You may reply to this email or contact us through our social pages if you need to update your request.
      </p>
    </div>
  `;

  const html = createEmailShell({
    preview: `Booking request received for ${details.packageName}.`,
    title: "Your booking request is in.",
    intro: `Hi ${details.guestName}, thank you for choosing Cirok Tagaytay. We received your stay request and have listed the details below for your reference.`,
    body,
    footer: `Cirok Tagaytay<br />Tagaytay City, Cavite, Philippines<br /><a href="${absoluteUrl(
      "/contact",
    )}" style="color:#3b6d11;text-decoration:none;">View contact page</a>`,
  });

  const text = [
    `Hi ${details.guestName},`,
    "",
    "Thank you for choosing Cirok Tagaytay. We received your booking request and will review availability shortly.",
    "",
    `Reference: ${details.referenceNumber}`,
    `Package: ${details.packageName}`,
    `Check-in: ${details.checkinLabel}`,
    `Check-out: ${details.checkoutLabel}`,
    `Guests: ${details.guests}`,
    `Total: ${details.totalLabel}`,
    `Phone: ${details.phone}`,
    `Notes: ${details.notes}`,
    "",
    `You may reply to this email or visit ${absoluteUrl("/contact")} if you need to update your request.`,
  ].join("\n");

  return {
    subject: `Booking request received: ${details.referenceNumber}`,
    html,
    text,
  };
}

export function buildResortBookingEmail(details: BookingEmailDetails) {
  const body = `
    <div style="margin-top:24px;padding:18px 20px;background-color:#f1efe8;border-left:4px solid #633806;">
      <div style="font-size:12px;letter-spacing:0.2em;text-transform:uppercase;color:#633806;">Action Needed</div>
      <div style="margin-top:8px;font-size:15px;line-height:1.7;color:#5f5e5a;">
        A new booking request has been submitted and is waiting for review in the admin dashboard.
      </div>
      <div style="margin-top:16px;">
        <a href="${absoluteUrl(
          "/admin/bookings",
        )}" style="display:inline-block;padding:11px 18px;background-color:#3b6d11;color:#faf8f4;text-decoration:none;font-size:13px;letter-spacing:0.12em;text-transform:uppercase;">Open Admin Dashboard</a>
      </div>
    </div>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:24px;border:1px solid #e3dfd5;border-collapse:collapse;">
      ${createSummaryRows(details)}
    </table>
  `;

  const html = createEmailShell({
    preview: `New booking request from ${details.guestName}.`,
    title: "A new booking request just came in.",
    intro: "The booking details below were submitted through the website and saved to the internal booking records.",
    body,
    footer: `${siteConfig.name}<br />Internal booking notification`,
  });

  const text = [
    "A new booking request has been submitted.",
    "",
    `Reference: ${details.referenceNumber}`,
    `Guest: ${details.guestName}`,
    `Email: ${details.guestEmail}`,
    `Phone: ${details.phone}`,
    `Package: ${details.packageName}`,
    `Check-in: ${details.checkinLabel}`,
    `Check-out: ${details.checkoutLabel}`,
    `Guests: ${details.guests}`,
    `Total: ${details.totalLabel}`,
    `Notes: ${details.notes}`,
    "",
    `Admin dashboard: ${absoluteUrl("/admin/bookings")}`,
  ].join("\n");

  return {
    subject: `New booking request: ${details.referenceNumber}`,
    html,
    text,
  };
}

export function buildGuestStatusEmail(
  details: BookingEmailDetails,
  status: "confirmed" | "cancelled",
) {
  const isConfirmed = status === "confirmed";
  const accentColor = isConfirmed ? "#3b6d11" : "#633806";
  const label = isConfirmed ? "Booking Confirmed" : "Booking Cancelled";
  const title = isConfirmed
    ? "Your stay is confirmed."
    : "Your booking request was cancelled.";
  const intro = isConfirmed
    ? `Hi ${details.guestName}, your booking request has been confirmed by our team. Here are your stay details for reference.`
    : `Hi ${details.guestName}, we’re writing to let you know that your booking request has been marked as cancelled in our system.`;
  const followUp = isConfirmed
    ? "Please keep this email as your reference. If you need to update your stay details, simply reply and our team will assist you."
    : "If you would like to request a different date, you may send a new booking request or reply to this email so we can assist you.";
  const body = `
    <div style="margin-top:24px;padding:18px 20px;background-color:#f1efe8;border-left:4px solid ${accentColor};">
      <div style="font-size:12px;letter-spacing:0.2em;text-transform:uppercase;color:${accentColor};">${label}</div>
      <div style="margin-top:8px;font-size:15px;line-height:1.7;color:#5f5e5a;">
        ${followUp}
      </div>
    </div>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:24px;border:1px solid #e3dfd5;border-collapse:collapse;">
      ${createSummaryRows(details)}
    </table>
  `;

  const html = createEmailShell({
    preview: isConfirmed
      ? `Booking ${details.referenceNumber} confirmed by Cirok Tagaytay.`
      : `Booking ${details.referenceNumber} cancelled by Cirok Tagaytay.`,
    title,
    intro,
    body,
    footer: `Cirok Tagaytay<br />Tagaytay City, Cavite, Philippines<br /><a href="${absoluteUrl(
      "/contact",
    )}" style="color:#3b6d11;text-decoration:none;">View contact page</a>`,
  });

  const text = [
    `Hi ${details.guestName},`,
    "",
    isConfirmed
      ? "Your booking request has been confirmed by our team."
      : "Your booking request has been cancelled in our system.",
    "",
    `Reference: ${details.referenceNumber}`,
    `Package: ${details.packageName}`,
    `Check-in: ${details.checkinLabel}`,
    `Check-out: ${details.checkoutLabel}`,
    `Guests: ${details.guests}`,
    `Total: ${details.totalLabel}`,
    `Phone: ${details.phone}`,
    `Notes: ${details.notes}`,
    "",
    followUp,
  ].join("\n");

  return {
    subject: isConfirmed
      ? `Booking confirmed: ${details.referenceNumber}`
      : `Booking cancelled: ${details.referenceNumber}`,
    html,
    text,
  };
}
