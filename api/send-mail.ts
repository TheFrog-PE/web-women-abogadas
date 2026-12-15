import nodemailer from 'nodemailer';

const ALLOWED_ORIGINS = [
  'https://wiccolombia.com',
  'https://www.wiccolombia.com',
  'https://web-women-abogadas.vercel.app',
  'http://localhost:5173',
  'http://localhost:3000',
];

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutos
const RATE_LIMIT_MAX = 5;
const ipHits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (ipHits.get(ip) || []).filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);
  if (recent.length >= RATE_LIMIT_MAX) {
    ipHits.set(ip, recent);
    return true;
  }
  recent.push(now);
  ipHits.set(ip, recent);
  return false;
}

function isAllowedSource(req: any): boolean {
  const origin = String(req.headers?.origin || '').trim().toLowerCase();
  const referer = String(req.headers?.referer || '').trim().toLowerCase();
  if (origin) {
    return ALLOWED_ORIGINS.some((o) => origin === o);
  }
  if (referer) {
    return ALLOWED_ORIGINS.some((o) => referer.startsWith(`${o}/`) || referer === o);
  }
  return false;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function cleanField(value: unknown, maxLen = 500): string {
  return String(value ?? '').trim().slice(0, maxLen);
}

const TIPO_LABELS: Record<string, string> = {
  afiliacion: 'Postulación de Afiliación WIC',
  opentowork: 'Solicitud Open to Work',
  articulo: 'Propuesta Editorial / Artículo',
  contacto: 'Consulta Institucional',
};

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ success: false, error: 'Método no permitido' });
  }

  if (!isAllowedSource(req)) {
    return res.status(403).json({ success: false, error: 'Origen no autorizado.' });
  }

  const forwarded = String(req.headers?.['x-forwarded-for'] || '');
  const clientIp = (forwarded.split(',')[0] || req.socket?.remoteAddress || 'unknown').trim();
  if (isRateLimited(clientIp)) {
    return res.status(429).json({
      success: false,
      error: 'Has realizado demasiados envíos en pocos minutos. Intenta nuevamente en breve.',
    });
  }

  const smtpUser = (process.env.SMTP_USER || 'informes@wiccolombia.com').trim();
  const smtpPass = (process.env.SMTP_PASS || '').replace(/\s+/g, '').trim();

  if (!smtpPass) {
    return res.status(503).json({
      success: false,
      error: 'SMTP_PASS no configurada en Vercel Environment Variables.',
    });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body || {});

    // Honeypot anti-bots: si viene relleno, responder OK sin enviar correo
    if (body._honey || body.website) {
      return res.status(200).json({ success: true, message: 'Correo enviado correctamente.' });
    }

    const nombre = cleanField(body.nombre_completo || body.nombre, 160);
    const email = cleanField(body.email, 190);
    const tipo = cleanField(body.tipo_solicitud || 'afiliacion', 40).toLowerCase();
    const tipoLabel = TIPO_LABELS[tipo] || 'Solicitud Web';

    if (!nombre || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(422).json({
        success: false,
        error: 'Nombre completo y correo electrónico válidos son obligatorios.',
      });
    }

    const fields: Array<[string, string]> = [
      ['Tipo de solicitud', tipoLabel],
      ['Nombre completo', nombre],
      ['Correo electrónico', email],
    ];

    const telefono = cleanField(body.telefono, 50);
    const empresa = cleanField(body.empresa, 200);
    const cargo = cleanField(body.cargo_actual, 200);
    const experiencia = cleanField(body.experiencia_anos, 80);
    const plan = cleanField(body.plan_interes, 180);
    const linkedin = cleanField(body.linkedin_url, 300);
    const motivo = cleanField(body.motivo_postulacion, 2500);
    const origen = cleanField(body.origen, 300);

    if (telefono) fields.push(['Teléfono / WhatsApp', telefono]);
    if (empresa) fields.push(['Empresa / Firma', empresa]);
    if (cargo) fields.push(['Especialidad / Cargo', cargo]);
    if (experiencia) fields.push(['Experiencia en Compliance', experiencia]);
    if (plan) fields.push(['Plan de interés', plan]);
    if (linkedin) fields.push(['Perfil LinkedIn', linkedin]);
    if (motivo) fields.push(['Mensaje / Detalle', motivo]);
    if (origen) fields.push(['Página de origen', origen]);

    const rowsHtml = fields
      .map(
        ([label, val]) => `
        <tr>
          <td style="padding:12px 16px;border-bottom:1px solid #F1F5F9;font-weight:700;color:#475569;width:36%;font-size:13px;vertical-align:top;">${escapeHtml(label)}</td>
          <td style="padding:12px 16px;border-bottom:1px solid #F1F5F9;color:#0F172A;font-size:14px;line-height:1.5;white-space:pre-wrap;">${escapeHtml(val)}</td>
        </tr>`
      )
      .join('');

    const textBody = [
      `Nueva solicitud recibida en wiccolombia.com`,
      `----------------------------------------`,
      ...fields.map(([k, v]) => `${k}: ${v}`),
      `----------------------------------------`,
      `Puedes responder directamente a este correo para contactar a ${nombre} (${email}).`,
    ].join('\n');

    const htmlBody = `<!doctype html>
<html lang="es">
<head><meta charset="UTF-8" /></head>
<body style="margin:0;padding:24px;background-color:#F8FAFC;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#0F172A;">
  <div style="max-width:620px;margin:0 auto;background-color:#FFFFFF;border-radius:14px;overflow:hidden;border:1px solid #E2E8F0;box-shadow:0 4px 20px rgba(15,23,42,0.06);">
    <div style="background:linear-gradient(135deg,#0A1128 0%,#7B1FA2 60%,#af1daa 100%);padding:24px 28px;color:#FFFFFF;">
      <div style="font-size:11px;letter-spacing:1.8px;text-transform:uppercase;font-weight:700;opacity:0.85;margin-bottom:6px;">
        WOMEN IN COMPLIANCE COLOMBIA
      </div>
      <h1 style="margin:0;font-size:20px;font-weight:800;line-height:1.3;">
        ${escapeHtml(tipoLabel)}
      </h1>
    </div>
    <div style="padding:22px 24px;">
      <p style="margin:0 0 16px 0;font-size:14px;color:#475569;line-height:1.6;">
        Se ha registrado una nueva solicitud desde el sitio web oficial <strong>wiccolombia.com</strong>. Puedes hacer clic en <strong>Responder</strong> para escribir directamente a <strong>${escapeHtml(nombre)}</strong>.
      </p>
      <table style="width:100%;border-collapse:collapse;background:#FFFFFF;border:1px solid #E2E8F0;border-radius:8px;overflow:hidden;">
        <tbody>${rowsHtml}</tbody>
      </table>
      <div style="margin-top:20px;padding-top:16px;border-top:1px solid #F1F5F9;font-size:12px;color:#94A3B8;display:flex;justify-content:space-between;">
        <span>Enviado automáticamente desde wiccolombia.com</span>
      </div>
    </div>
  </div>
</body>
</html>`;

    const transporter = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 465,
      secure: true,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    await transporter.sendMail({
      from: `"WIC Colombia Web" <${smtpUser}>`,
      to: smtpUser,
      replyTo: `"${nombre.replace(/["\r\n]/g, '')}" <${email}>`,
      subject: `${tipoLabel} - ${nombre} | WIC Colombia`,
      text: textBody,
      html: htmlBody,
    });

    return res.status(200).json({ success: true, message: 'Correo enviado correctamente.' });
  } catch (err: any) {
    console.error('[WIC_SEND_MAIL_ERROR]', err?.message || err);
    return res.status(500).json({
      success: false,
      error: 'No se pudo enviar la notificación por correo.',
    });
  }
}
