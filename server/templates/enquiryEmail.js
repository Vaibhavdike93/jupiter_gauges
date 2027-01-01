function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function buildRows(fields) {
  return fields
    .filter(([, val]) => val !== undefined && val !== null && String(val).trim() !== '')
    .map(
      ([label, val]) => `
        <tr>
          <td style="padding:10px 14px;border-bottom:1px solid #E2E6EB;font-weight:600;color:#1B1F23;width:36%;vertical-align:top;">
            ${escapeHtml(label)}
          </td>
          <td style="padding:10px 14px;border-bottom:1px solid #E2E6EB;color:#2F353B;white-space:pre-wrap;vertical-align:top;">
            ${escapeHtml(val)}
          </td>
        </tr>`
    )
    .join('');
}

/**
 * Builds HTML + plain-text email sent to Jupiter Gauges sales desk.
 */
export function buildAdminEnquiryEmail(payload) {
  const {
    referenceId,
    source,
    name,
    company,
    phone,
    email,
    product,
    toleranceClass,
    nominalSize,
    quantity,
    message,
    fileName
  } = payload;

  const subject = `[${referenceId}] New ${source} Enquiry – ${product || 'General'} (${company})`;

  const fields = [
    ['Reference ID', referenceId],
    ['Form Source', source],
    ['Contact Person', name],
    ['Company / Unit', company],
    ['Phone / WhatsApp', phone ? `+91 ${phone}` : ''],
    ['Email Address', email],
    ['Gauge / Product', product],
    ['Tolerance Class', toleranceClass],
    ['Nominal Size', nominalSize],
    ['Quantity', quantity],
    ['Attachment', fileName],
    ['Message / Notes', message]
  ];

  const html = `
    <div style="font-family:Inter,Arial,sans-serif;max-width:640px;margin:0 auto;background:#FFFFFF;border:1px solid #E2E6EB;border-radius:8px;overflow:hidden;">
      <div style="background:#1B1F23;padding:20px 24px;border-bottom:3px solid #F4C430;">
        <div style="color:#F4C430;font-size:12px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;">
          Jupiter Gauges · Website Enquiry
        </div>
        <h2 style="color:#FFFFFF;margin:6px 0 0;font-size:20px;">
          New ${escapeHtml(source)} Request
        </h2>
      </div>
      <div style="padding:20px 24px;">
        <p style="margin:0 0 16px;color:#5A626A;font-size:14px;">
          Submitted on ${escapeHtml(new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }))} IST
        </p>
        <table style="width:100%;border-collapse:collapse;border:1px solid #E2E6EB;font-size:14px;">
          <tbody>
            ${buildRows(fields)}
          </tbody>
        </table>
      </div>
      <div style="background:#F6F7F9;padding:14px 24px;font-size:12px;color:#5A626A;border-top:1px solid #E2E6EB;">
        Jupiter Gauges · Sr. No. 27, Behind Hotel Relax, Kharadi, Pune - 411014, Maharashtra, India
      </div>
    </div>
  `;

  const text = [
    `JUPITER GAUGES - NEW ${source.toUpperCase()} ENQUIRY`,
    `Reference: ${referenceId}`,
    `Date: ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })} IST`,
    '--------------------------------------------------',
    ...fields
      .filter(([, val]) => val !== undefined && val !== null && String(val).trim() !== '')
      .map(([label, val]) => `${label}: ${val}`)
  ].join('\n');

  return { subject, html, text };
}

/**
 * Builds HTML + plain-text acknowledgement email sent to the customer (optional).
 */
export function buildCustomerReplyEmail(payload) {
  const { referenceId, name, product } = payload;
  const subject = `We received your enquiry – Jupiter Gauges (${referenceId})`;

  const html = `
    <div style="font-family:Inter,Arial,sans-serif;max-width:600px;margin:0 auto;background:#FFFFFF;border:1px solid #E2E6EB;border-radius:8px;overflow:hidden;">
      <div style="background:#1B1F23;padding:20px 24px;border-bottom:3px solid #F4C430;">
        <div style="color:#F4C430;font-size:18px;font-weight:800;letter-spacing:-0.01em;">
          JUPITER GAUGES
        </div>
        <div style="color:#AEB6BF;font-size:12px;margin-top:2px;">Micron Matters…</div>
      </div>
      <div style="padding:24px;color:#2F353B;font-size:14px;line-height:1.65;">
        <p style="margin-top:0;">Dear <strong>${escapeHtml(name)}</strong>,</p>
        <p>
          Thank you for contacting <strong>Jupiter Gauges</strong>. We have received your enquiry
          ${product ? `for <strong>${escapeHtml(product)}</strong>` : ''} (Reference: <strong>${escapeHtml(referenceId)}</strong>).
        </p>
        <p>
          Our team will review your requirements and get back to you shortly. For urgent assistance, feel free to call or WhatsApp us at <strong>+91 97663 64841</strong>.
        </p>
        <p style="margin-bottom:0;">
          Regards,<br />
          <strong>Jupiter Gauges</strong><br />
          Sr. No. 27, Behind Hotel Relax, Kharadi, Pune - 411014, Maharashtra, India<br />
          Email: jupitergauges@gmail.com | Phone: +91 97663 64841<br />
          Hours: 8:00 AM – 8:00 PM (Closed Thursday)
        </p>
      </div>
    </div>
  `;

  const text = [
    `Dear ${name},`,
    '',
    `Thank you for contacting Jupiter Gauges. We have received your enquiry${product ? ` for ${product}` : ''} (Reference: ${referenceId}).`,
    'Our team will review your requirements and get back to you shortly.',
    'For urgent assistance, call or WhatsApp us at +91 97663 64841.',
    '',
    'Regards,',
    'Jupiter Gauges',
    'Sr. No. 27, Behind Hotel Relax, Kharadi, Pune - 411014, Maharashtra, India',
    'Email: jupitergauges@gmail.com | Phone: +91 97663 64841',
    'Hours: 8:00 AM – 8:00 PM (Closed Thursday)'
  ].join('\n');

  return { subject, html, text };
}
