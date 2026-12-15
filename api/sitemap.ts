const SITE_URL = 'https://wiccolombia.com';
const API_BASE = 'https://api.wiccolombia.com';

interface ApiArticle {
  id?: string | number;
  slug?: string;
  title?: string;
  image?: string;
  status?: string;
  updated_at?: string;
  created_at?: string;
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function cleanImageUrl(raw?: string | null): string | null {
  if (!raw) return null;
  const withoutHash = raw.split('#')[0].trim();
  if (!withoutHash || withoutHash.startsWith('data:')) return null;
  if (/^https?:\/\//i.test(withoutHash)) return withoutHash;
  const path = withoutHash.startsWith('/') ? withoutHash : `/${withoutHash}`;
  return `${SITE_URL}${encodeURI(path)}`;
}

function toIsoDate(raw?: string | null): string {
  if (raw) {
    const normalized = raw.includes(' ') && !raw.includes('T') ? raw.replace(' ', 'T') : raw;
    const d = new Date(normalized);
    if (!isNaN(d.getTime())) {
      return d.toISOString().slice(0, 10);
    }
  }
  return new Date().toISOString().slice(0, 10);
}

async function fetchPublishedArticles(): Promise<ApiArticle[]> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 4500);
  try {
    const res = await fetch(`${API_BASE}/articulos?_t=${Date.now()}`, {
      signal: controller.signal,
      headers: { Accept: 'application/json' },
    });
    if (!res.ok) return [];
    const json = await res.json();
    const list: ApiArticle[] = Array.isArray(json?.data) ? json.data : Array.isArray(json) ? json : [];
    return list.filter((item) => {
      const status = String(item.status || 'Publicado').toLowerCase();
      return !status.includes('borrador') && !status.includes('draft') && !status.includes('programado');
    });
  } catch {
    return [];
  } finally {
    clearTimeout(timeoutId);
  }
}

export default async function handler(_req: any, res: any) {
  const today = new Date().toISOString().slice(0, 10);

  const staticPages: Array<{
    loc: string;
    lastmod: string;
    changefreq: string;
    priority: string;
    image?: { loc: string; title: string };
  }> = [
    {
      loc: `${SITE_URL}/`,
      lastmod: today,
      changefreq: 'weekly',
      priority: '1.0',
      image: {
        loc: `${SITE_URL}/Fotos/Imagen%20para%20Inicio%20-%2001.jpg`,
        title: 'Women in Compliance Colombia - Red de Liderazgo en Compliance y Gobierno Corporativo',
      },
    },
    {
      loc: `${SITE_URL}/miembros`,
      lastmod: today,
      changefreq: 'weekly',
      priority: '0.9',
      image: {
        loc: `${SITE_URL}/Fotos/Imagen%20para%20Inicio%20-%2002.jpg`,
        title: 'Directorio de Miembros y Afiliadas Fundadoras de WIC Colombia',
      },
    },
    {
      loc: `${SITE_URL}/eventos`,
      lastmod: today,
      changefreq: 'weekly',
      priority: '0.9',
      image: {
        loc: `${SITE_URL}/Fotos/Imagen%20portada%20Evento%20-%20Desayuno%20-%2006.jpg`,
        title: 'Eventos y Desayunos Ejecutivos de Liderazgo en Compliance - WIC Colombia',
      },
    },
    {
      loc: `${SITE_URL}/eventos/2do-desayuno-wic-colombia-lanzamiento-digital-compliance`,
      lastmod: today,
      changefreq: 'monthly',
      priority: '0.85',
      image: {
        loc: `${SITE_URL}/Fotos/Fotos%20Desayuno%2002/desayuno-2-01.webp`,
        title: '2do Desayuno WIC Colombia - Relacionamiento y Lanzamiento Digital en Compliance',
      },
    },
    {
      loc: `${SITE_URL}/eventos/desayuno-wic-colombia-liderazgo-compliance`,
      lastmod: today,
      changefreq: 'monthly',
      priority: '0.85',
      image: {
        loc: `${SITE_URL}/Fotos/Imagen%20portada%20Evento%20-%20Desayuno%20-%2006.jpg`,
        title: 'Desayuno WIC Colombia - Conexión y Liderazgo Estratégico en Compliance',
      },
    },
    {
      loc: `${SITE_URL}/contenido`,
      lastmod: today,
      changefreq: 'weekly',
      priority: '0.9',
    },
    {
      loc: `${SITE_URL}/opentowork`,
      lastmod: today,
      changefreq: 'weekly',
      priority: '0.8',
    },
    {
      loc: `${SITE_URL}/unete`,
      lastmod: today,
      changefreq: 'monthly',
      priority: '0.8',
    },
  ];

  const liveArticles = await fetchPublishedArticles();
  const articlesToInclude: ApiArticle[] =
    liveArticles.length > 0
      ? liveArticles
      : [
          {
            slug: 'art-compliance-gobierno',
            title: 'Compliance y buen gobierno corporativo',
            image: '/Fotos/Imagen para Inicio - Eventos 04.jpg',
            updated_at: today,
          },
        ];

  const seenSlugs = new Set<string>();
  const articleEntries = articlesToInclude
    .map((art) => {
      const slug = String(art.slug || art.id || '').trim();
      if (!slug || seenSlugs.has(slug.toLowerCase())) return null;
      seenSlugs.add(slug.toLowerCase());
      const imgUrl = cleanImageUrl(art.image);
      return {
        loc: `${SITE_URL}/contenido/${encodeURIComponent(slug)}`,
        lastmod: toIsoDate(art.updated_at || art.created_at),
        changefreq: 'monthly',
        priority: '0.8',
        image: imgUrl && art.title ? { loc: imgUrl, title: art.title } : undefined,
      };
    })
    .filter((entry): entry is NonNullable<typeof entry> => Boolean(entry));

  const allEntries = [...staticPages, ...articleEntries];

  const urlNodes = allEntries
    .map((entry) => {
      const imageBlock = entry.image
        ? `\n    <image:image>\n      <image:loc>${escapeXml(entry.image.loc)}</image:loc>\n      <image:title>${escapeXml(entry.image.title)}</image:title>\n    </image:image>`
        : '';
      return `  <url>\n    <loc>${escapeXml(entry.loc)}</loc>\n    <lastmod>${entry.lastmod}</lastmod>\n    <changefreq>${entry.changefreq}</changefreq>\n    <priority>${entry.priority}</priority>${imageBlock}\n  </url>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"\n        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${urlNodes}\n</urlset>\n`;

  res.setHeader('Content-Type', 'application/xml; charset=utf-8');
  res.setHeader('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=86400');
  res.status(200).send(xml);
}
