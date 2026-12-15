const SITE_URL = 'https://wiccolombia.com';
const API_BASE = 'https://api.wiccolombia.com';
const DEFAULT_IMAGE = `${SITE_URL}/Fotos/Imagen%20para%20Inicio%20-%2001.jpg`;

interface RouteMeta {
  title: string;
  description: string;
  image: string;
  type: 'website' | 'article';
  url: string;
  author?: string;
}

const STATIC_ROUTES: Record<string, Omit<RouteMeta, 'url' | 'type'>> = {
  '/': {
    title: 'Women in Compliance Colombia | Red de Liderazgo, Ética y Gobierno Corporativo',
    description:
      'Comunidad oficial y red profesional de mujeres líderes y abogadas en Colombia dedicadas a la ética empresarial, cumplimiento normativo (SAGRILAFT, PTEE) y gobierno corporativo.',
    image: `${SITE_URL}/Fotos/Imagen%20para%20Inicio%20-%2001.jpg`,
  },
  '/miembros': {
    title: 'Miembros y Afiliadas Fundadoras | WIC Colombia',
    description:
      'Directorio de afiliadas fundadoras y miembros de Women in Compliance Colombia: abogadas, oficiales de cumplimiento y expertas en gobierno corporativo.',
    image: `${SITE_URL}/Fotos/Imagen%20para%20Inicio%20-%2002.jpg`,
  },
  '/eventos': {
    title: 'Eventos y Desayunos de Liderazgo | WIC Colombia',
    description:
      'Agenda de eventos, desayunos ejecutivos y espacios de networking de alta dirección en compliance, riesgos y gobierno corporativo en Colombia.',
    image: `${SITE_URL}/Fotos/Imagen%20portada%20Evento%20-%20Desayuno%20-%2006.jpg`,
  },
  '/eventos/2do-desayuno-wic-colombia-lanzamiento-digital-compliance': {
    title: '2do Desayuno WIC Colombia | Eventos WIC Colombia',
    description:
      'Segundo desayuno de WIC Colombia en el Metropolitan Club de Bogotá: relacionamiento, diálogo y lanzamiento oficial de wiccolombia.com.',
    image: `${SITE_URL}/Fotos/Fotos%20Desayuno%2002/desayuno-2-01.webp`,
  },
  '/eventos/desayuno-wic-colombia-liderazgo-compliance': {
    title: 'Desayuno WIC Colombia | Eventos WIC Colombia',
    description:
      'Desayuno de Trabajo WIC Colombia en el Metropolitan Club de Bogotá: conexión, apoyo mutuo y liderazgo estratégico en Compliance y Gobierno Corporativo.',
    image: `${SITE_URL}/Fotos/Imagen%20portada%20Evento%20-%20Desayuno%20-%2006.jpg`,
  },
  '/contenido': {
    title: 'Contenidos y Artículos de Compliance | WIC Colombia',
    description:
      'Artículos técnicos, análisis y recursos sobre SAGRILAFT, SARLAFT, PTEE, anticorrupción, protección de datos y buen gobierno corporativo.',
    image: `${SITE_URL}/Fotos/Imagen%20para%20Inicio%20-%20Eventos%2004.jpg`,
  },
  '/opentowork': {
    title: 'Open to Work: Talento en Compliance | WIC Colombia',
    description:
      'Directorio de talento Open to Work: consultoras, conferencistas y especialistas en cumplimiento normativo y gobierno corporativo disponibles para nuevos retos.',
    image: `${SITE_URL}/Fotos/Imagen%20para%20Inicio%20-%2003.jpg`,
  },
  '/unete': {
    title: 'Únete a WIC Colombia | Membresía y Afiliación',
    description:
      'Postúlate a la red Women in Compliance Colombia. Conoce los planes de afiliación estándar y corporativa y sus beneficios.',
    image: `${SITE_URL}/Fotos/Imagen%20para%20Inicio%20-%2001.jpg`,
  },
};

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function cleanImageUrl(raw?: string | null): string {
  if (!raw) return DEFAULT_IMAGE;
  const withoutHash = raw.split('#')[0].trim();
  if (!withoutHash || withoutHash.startsWith('data:')) return DEFAULT_IMAGE;
  if (/^https?:\/\//i.test(withoutHash)) return withoutHash;
  const path = withoutHash.startsWith('/') ? withoutHash : `/${withoutHash}`;
  return `${SITE_URL}${encodeURI(path)}`;
}

async function fetchArticleBySlug(slug: string): Promise<{
  title?: string;
  summary?: string;
  snippet?: string;
  image?: string;
  author?: string;
} | null> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 4000);
  try {
    const directRes = await fetch(`${API_BASE}/articulos/${encodeURIComponent(slug)}?_t=${Date.now()}`, {
      signal: controller.signal,
      headers: { Accept: 'application/json' },
    });
    if (directRes.ok) {
      const json = await directRes.json();
      const art = json?.data ?? json;
      if (art && art.title) return art;
    }

    const listRes = await fetch(`${API_BASE}/articulos?_t=${Date.now()}`, {
      signal: controller.signal,
      headers: { Accept: 'application/json' },
    });
    if (!listRes.ok) return null;
    const listJson = await listRes.json();
    const items = Array.isArray(listJson?.data) ? listJson.data : Array.isArray(listJson) ? listJson : [];
    return (
      items.find((item: any) => {
        const s = String(item.slug || item.id || '').toLowerCase();
        return s === slug.toLowerCase();
      }) || null
    );
  } catch {
    return null;
  } finally {
    clearTimeout(timeoutId);
  }
}

export default async function handler(req: any, res: any) {
  const rawPath = typeof req?.query?.path === 'string' ? req.query.path : '/';
  const normalizedPath = (`/${rawPath.replace(/^\/+/, '')}`).replace(/\/+$/, '') || '/';

  let meta: RouteMeta = {
    ...STATIC_ROUTES['/'],
    type: 'website',
    url: `${SITE_URL}/`,
  };

  const articleMatch = normalizedPath.match(/^\/contenido\/([^/]+)$/i);
  if (articleMatch) {
    const slug = decodeURIComponent(articleMatch[1]);
    const art = await fetchArticleBySlug(slug);
    const canonicalUrl = `${SITE_URL}/contenido/${encodeURIComponent(slug)}`;
    if (art && art.title) {
      meta = {
        title: `${art.title} | WIC Colombia`,
        description:
          art.summary ||
          art.snippet ||
          STATIC_ROUTES['/contenido'].description,
        image: cleanImageUrl(art.image),
        type: 'article',
        url: canonicalUrl,
        author: art.author || 'WIC Colombia',
      };
    } else {
      meta = {
        ...STATIC_ROUTES['/contenido'],
        type: 'website',
        url: canonicalUrl,
      };
    }
  } else {
    const staticRoute = STATIC_ROUTES[normalizedPath.toLowerCase()];
    if (staticRoute) {
      meta = {
        ...staticRoute,
        type: 'website',
        url: `${SITE_URL}${normalizedPath.toLowerCase() === '/' ? '/' : normalizedPath.toLowerCase()}`,
      };
    }
  }

  const html = `<!doctype html>
<html lang="es-CO">
<head>
  <meta charset="UTF-8" />
  <title>${escapeHtml(meta.title)}</title>
  <meta name="description" content="${escapeHtml(meta.description)}" />
  <meta name="robots" content="index, follow, max-image-preview:large" />
  <link rel="canonical" href="${escapeHtml(meta.url)}" />

  <meta property="og:type" content="${meta.type}" />
  <meta property="og:locale" content="es_CO" />
  <meta property="og:site_name" content="Women in Compliance Colombia" />
  <meta property="og:title" content="${escapeHtml(meta.title)}" />
  <meta property="og:description" content="${escapeHtml(meta.description)}" />
  <meta property="og:url" content="${escapeHtml(meta.url)}" />
  <meta property="og:image" content="${escapeHtml(meta.image)}" />
  <meta property="og:image:alt" content="${escapeHtml(meta.title)}" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${escapeHtml(meta.title)}" />
  <meta name="twitter:description" content="${escapeHtml(meta.description)}" />
  <meta name="twitter:url" content="${escapeHtml(meta.url)}" />
  <meta name="twitter:image" content="${escapeHtml(meta.image)}" />
</head>
<body>
  <main>
    <h1>${escapeHtml(meta.title)}</h1>
    <p>${escapeHtml(meta.description)}</p>
    <p><a href="${escapeHtml(meta.url)}">Ver en Women in Compliance Colombia</a></p>
  </main>
</body>
</html>`;

  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', 'public, s-maxage=900, stale-while-revalidate=3600');
  res.status(200).send(html);
}
