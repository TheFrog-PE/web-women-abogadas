import nodemailer from 'nodemailer';

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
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

    const nombre = String(body.nombre_completo || body.nombre || '').trim();
    const email = String(body.email || '').trim();
    const tipo = String(body.tipo_solicitud || 'afiliacion').toLowerCase().trim();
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

    if (body.telefono && String(body.telefono).trim()) {
      fields.push(['Teléfono / WhatsApp', String(body.telefono).trim()]);
    }
    if (body.empresa && String(body.empresa).trim()) {
      fields.push(['Empresa / Firma', String(body.empresa).trim()]);
    }
    if (body.cargo_actual && String(body.cargo_actual).trim()) {
      fields.push(['Especialidad / Cargo', String(body.cargo_actual).trim()]);
    }
    if (body.experiencia_anos && String(body.experiencia_anos).trim()) {
      fields.push(['Experiencia en Compliance', String(body.experiencia_anos).trim()]);
    }
    if (body.plan_interes && String(body.plan_interes).trim()) {
      fields.push(['Plan de interés', String(body.plan_interes).trim()]);
    }
    if (body.linkedin_url && String(body.linkedin_url).trim()) {
      fields.push(['Perfil LinkedIn', String(body.linkedin_url).trim()]);
    }
    if (body.motivo_postulacion && String(body.motivo_postulacion).trim()) {
      fields.push(['Mensaje / Detalle', String(body.motivo_postulacion).trim()]);
    }
    if (body.origen && String(body.origen).trim()) {
      fields.push(['Página de origen', String(body.origen).trim()]);
    }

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
      replyTo: `"${nombre.replace(/"/g, '')}" <${email}>`,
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
