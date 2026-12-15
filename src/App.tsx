import { useState, useEffect, useMemo, useRef } from 'react';
import { 
  ChevronRight, 
  ChevronLeft, 
  Calendar,
  MapPin, 
  Award, 
  BookOpen, 
  Users, 
  Mail, 
  Phone, 
  ExternalLink,
  Search,
  X,
  UserCheck,
  ShieldCheck,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  Trash2,
  Save,
  Camera,
  Link as LinkIcon,
  Edit2,
  Eye,
  EyeOff,
  LogOut,
  Share2,
  Download,
  LayoutDashboard,
  TrendingUp,
  FileText,
  HelpCircle,
  Building2,
  Globe,
  PenTool,
  Lock as LockIcon,
  CheckCircle2,
  Home,
  AlertTriangle,
  ShieldAlert,
  Filter,
  ChevronDown,
  Menu,
  Briefcase,
  Megaphone,
  ArrowUp,
  ArrowDown,
  Plus,
  List,
  Heading2,
  Columns2,
  Quote,
  Type,
  Inbox,
  Clock,
  RefreshCw
} from 'lucide-react';
import { EventPhotosCarousel } from './EventPhotosCarousel';

const LinkedinIcon = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
    <rect x="2" y="9" width="4" height="12"></rect>
    <circle cx="4" cy="4" r="2"></circle>
  </svg>
);

const InstagramIcon = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

const TwitterIcon = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
);

const FacebookIcon = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
);

const WhatsappIcon = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.572-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.99c-.002 5.45-4.437 9.886-9.89 9.886"/>
  </svg>
);
import { MEMBERS_DATA } from './membersData';
import type { Member } from './membersData';
import { 
  getSocias, 
  saveSocia, 
  deleteSocia, 
  getArticulos, 
  saveArticulo, 
  deleteArticulo, 
  submitSolicitud, 
  getSolicitudes,
  updateSolicitudEstado,
  deleteSolicitud,
  loginAdminApi, 
  logoutAdminApi,
  hasValidAdminSession,
  getStoredAdminUser,
  saveAdminSession,
  optimizeImageForWeb, 
  uploadImageToServer,
  type SolicitudItem,
  type SolicitudEstado
} from './services/api';
import './index.css';

export interface EventSpeaker {
  name: string;
  role: string;
  photo: string;
}

export interface AgendaItem {
  time: string;
  title: string;
  desc: string;
  sala: string;
}

export interface EventDetailData {
  id: string;
  slug: string;
  title: string;
  badge: string;
  subtitle: string;
  location: string;
  dateStr: string;
  isPast: boolean;
  heroGradient: string;
  heroImage: string;
  photos: string[];
  description: string[];
  agenda: AgendaItem[];
  speakers: EventSpeaker[];
  attendeesCount?: string;
  seoKeywords?: string;
  photoAlts?: string[];
}

const AVATAR_FALLBACK = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 24 24' fill='%2394A3B8'%3E%3Crect width='24' height='24' fill='%23CBD5E1'/%3E%3Cpath d='M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z'/%3E%3C/svg%3E";

export interface AnuncioItem {
  id: string;
  image: string;
  title: string;
  category: string;
  subtitle: string;
  memberId?: string;
}

const ANUNCIOS_DATA: AnuncioItem[] = [
  {
    id: 'anuncio-1',
    image: '/Anuncios/anuncio-1-v2.webp',
    title: 'Rueda Abogados - María Paula Rueda',
    category: 'Gobierno Corporativo',
    subtitle: 'Asesoría Jurídica y Compliance Estratégico',
    memberId: 'maria-paula-rueda'
  },
  {
    id: 'anuncio-2',
    image: '/Anuncios/anuncio-2-v2.webp',
    title: 'Yolima Bautista - Contadora Pública',
    category: 'Juntas Directivas',
    subtitle: 'Cumplimiento Estratégico y SAGRILAFT',
    memberId: 'yolima-bautista'
  },
  {
    id: 'anuncio-3',
    image: '/Anuncios/anuncio-3-v2.webp',
    title: 'Liz Marcela Bejarano - Economista',
    category: 'SAGRILAFT & PTEE',
    subtitle: 'Gestión Integral de Riesgos y Regulación',
    memberId: 'liz-marcela-bejarano'
  },
  {
    id: 'anuncio-4',
    image: '/Anuncios/anuncio-4-v2.webp',
    title: 'Masterclass en Vivo - Adriana Gómez',
    category: 'Masterclass',
    subtitle: 'Adriana Gómez Presidente WIC Colombia',
    memberId: 'adriana-gomez'
  }
];

const EVENTS_DATA: Record<string, EventDetailData> = {
  'desayuno-1': {
    id: 'desayuno-1',
    slug: 'desayuno-wic-colombia-liderazgo-compliance',
    title: 'Desayuno WIC Colombia',
    badge: 'EVENTO REALIZADO',
    subtitle: 'Conexión, Apoyo Mutuo y Liderazgo Estratégico en Compliance',
    location: 'Metropolitan Club · Bogotá, Colombia',
    dateStr: 'Junio, 2026',
    isPast: true,
    attendeesCount: 'Más de 30 Asistentes',
    heroGradient: 'linear-gradient(105deg, #0F172A 0%, #af1daa 55%, #eb54ff 100%)',
    heroImage: '/Fotos/Imagen portada Evento - Desayuno - 06.webp',
    photos: [
      '/Fotos/Fotos Desayuno 07/Desayuno WIC COL 07 (1).webp',
      '/Fotos/Fotos Desayuno 07/Desayuno WIC COL 07 (2).webp',
      '/Fotos/Fotos Desayuno 07/Desayuno WIC COL 07 (3).webp',
      '/Fotos/Fotos Desayuno 07/Desayuno WIC COL 07 (4).webp',
      '/Fotos/Fotos Desayuno 07/Desayuno WIC COL 07 (5).webp',
      '/Fotos/Fotos Desayuno 07/Desayuno WIC COL 07 (6).webp',
      '/Fotos/Fotos Desayuno 07/Desayuno WIC COL 07 (7).webp',
      '/Fotos/Fotos Desayuno 07/Desayuno WIC COL 07 (8).webp',
    ],
    description: [
      'El Desayuno de Trabajo WIC Colombia reunió a destacadas especialistas, directoras legales y oficiales de cumplimiento para analizar las tendencias clave en Gobierno Corporativo, Gestión de Riesgos y Compliance. Un encuentro exclusivo de aprendizaje, intercambio de experiencias y networking estratégico entre líderes del sector público y privado.'
    ],
    agenda: [
      { time: '08:00 – 08:30', title: 'Registro & Desayuno de Networking', desc: 'Recepción de asistentes e integración estratégica.', sala: 'Salón Principal' },
      { time: '08:30 – 09:30', title: 'Ponencia Principal: Gobierno Corporativo y Compliance', desc: 'Conferencia sobre buenas prácticas de gobierno e integridad corporativa.', sala: 'Auditorio' },
      { time: '09:30 – 10:30', title: 'Mesa de Diálogo & Cierre', desc: 'Espacio de preguntas, conclusiones y compromisos de la red.', sala: 'Salón Principal' },
    ],
    speakers: [
      { name: 'ADRIANA PATRICIA GÓMEZ BARAJAS', role: 'Presidenta WIC Colombia & Socia Cremades & Calvo-Sotelo', photo: '/Fotos/Miembros/ADRIANA PATRICIA GOMEZ BARAJAS.webp' }
    ],
    seoKeywords: 'Desayuno WIC Colombia, Gobierno Corporativo, Compliance, SAGRILAFT, Gestión de Riesgos y Liderazgo Femenino en Bogotá',
    photoAlts: [
      'Apertura del 1er Desayuno WIC Colombia de mujeres líderes en compliance y gobierno corporativo en el Metropolitan Club de Bogotá',
      'Mesa ejecutiva de networking y cumplimiento normativo SAGRILAFT y PTEE durante el Desayuno WIC Colombia',
      'Intercambio de experiencias en ética empresarial y gestión de riesgos entre oficiales de cumplimiento en Bogotá',
      'Ponencia sobre buen gobierno corporativo y liderazgo femenino en el 1er Desayuno de Women in Compliance Colombia',
      'Conversatorio de abogadas y directoras legales especialistas en compliance corporativo en Colombia',
      'Espacio de diálogo estratégico sobre prevención de riesgos y cultura de integridad en WIC Colombia',
      'Participación de líderes de cumplimiento normativo del sector público y privado en el Desayuno WIC Colombia',
      'Fotografía grupal oficial de fundadoras y asistentes del 1er Desayuno Women in Compliance Colombia en Bogotá'
    ]
  },
  'desayuno-2': {
    id: 'desayuno-2',
    slug: '2do-desayuno-wic-colombia-lanzamiento-digital-compliance',
    title: '2do Desayuno WIC Colombia',
    badge: 'EVENTO REALIZADO',
    subtitle: 'Relacionamiento, Diálogo y Lanzamiento Digital de WIC Colombia',
    location: 'Metropolitan Club · Bogotá, Colombia',
    dateStr: 'Diciembre, 2026',
    isPast: true,
    attendeesCount: 'Más de 20 Asistentes',
    heroGradient: 'linear-gradient(105deg, #0F172A 0%, #af1daa 55%, #eb54ff 100%)',
    heroImage: '/Fotos/Fotos Desayuno 02/desayuno-2-01.webp',
    photos: [
      '/Fotos/Fotos Desayuno 02/desayuno-2-01.webp',
      '/Fotos/Fotos Desayuno 02/desayuno-2-02.webp',
      '/Fotos/Fotos Desayuno 02/desayuno-2-03.webp',
      '/Fotos/Fotos Desayuno 02/desayuno-2-04.webp',
      '/Fotos/Fotos Desayuno 02/desayuno-2-05.webp',
      '/Fotos/Fotos Desayuno 02/desayuno-2-06.webp',
      '/Fotos/Fotos Desayuno 02/desayuno-2-07.webp',
      '/Fotos/Fotos Desayuno 02/desayuno-2-08.webp',
      '/Fotos/Fotos Desayuno 02/desayuno-2-09.webp',
      '/Fotos/Fotos Desayuno 02/desayuno-2-10.webp',
      '/Fotos/Fotos Desayuno 02/desayuno-2-11.webp',
      '/Fotos/Fotos Desayuno 02/desayuno-2-12.webp',
      '/Fotos/Fotos Desayuno 02/desayuno-2-13.webp',
      '/Fotos/Fotos Desayuno 02/desayuno-2-14.webp',
      '/Fotos/Fotos Desayuno 02/desayuno-2-15.webp',
    ],
    description: [
      'El segundo desayuno de WIC Colombia reunió a las participantes con las fundadoras en un espacio cercano de relacionamiento, diálogo e intercambio de experiencias tanto personales como profesionales. Durante el encuentro se socializó el fortalecimiento digital de la red, las redes sociales y el lanzamiento de la página web como una vitrina para visibilizar a las integrantes en sus nichos empresariales y dar a conocer sus servicios y proyectos.'
    ],
    agenda: [
      { time: '8:00 - 8:15 am', title: 'Bienvenida y propósito', desc: 'Apertura con las fundadoras para fortalecer la red y conectar desde la experiencia.', sala: 'Salón Principal' },
      { time: '8:15 - 8:30 am', title: 'Lo que somos y hacemos', desc: 'Recorrido por nuestros pilares de ética, cumplimiento y liderazgo femenino.', sala: 'Salón Principal' },
      { time: '8:30 - 8:45 am', title: 'Respaldo regional', desc: 'Conexión con nuestra trayectoria en Latinoamérica para crecer con visión de largo plazo.', sala: 'Salón Principal' },
      { time: '8:45 - 9:00 am', title: 'Lanzamiento oficial web', desc: 'Presentación de wiccolombia.com y nuestra estrategia digital en redes.', sala: 'Salón Principal' },
      { time: '9:00 - 9:30 am', title: 'Conversatorio y conexión entre pares', desc: 'Diálogo abierto para compartir trayectorias, experiencias personales y profesionales.', sala: 'Salón Principal' },
      { time: '9:30 - 9:45 am', title: 'Nuestros próximos eventos', desc: 'Adelanto de los próximos encuentros presenciales y de aprendizaje.', sala: 'Salón Principal' },
      { time: '9:45 - 10:00 am', title: 'Espacio de networking y proyectos', desc: 'Conexión directa entre integrantes para visibilizar servicios y oportunidades en sus nichos empresariales.', sala: 'Salón Principal' },
      { time: '10:00 - 10:15 am', title: 'Registro en fotos y videos', desc: 'Foto grupal, capturas del encuentro y grabaciones cortas de cierre y testimonios.', sala: 'Salón Principal' },
    ],
    speakers: [
      { name: 'ADRIANA PATRICIA GÓMEZ BARAJAS', role: 'Presidenta WIC Colombia & Socia Cremades & Calvo-Sotelo', photo: '/Fotos/Miembros/ADRIANA PATRICIA GOMEZ BARAJAS.webp' }
    ],
    seoKeywords: '2do Desayuno WIC Colombia, Lanzamiento Digital wiccolombia.com, Networking Compliance, Ética Empresarial y Liderazgo Femenino en Bogotá',
    photoAlts: [
      'Material institucional y bienvenida del 2do Desayuno WIC Colombia en el Metropolitan Club de Bogotá',
      'Presentación de propósito y pilares de ética, compliance y liderazgo femenino en el 2do Desayuno WIC Colombia',
      'Integrantes y fundadoras compartiendo experiencias en gobierno corporativo y cumplimiento normativo en Bogotá',
      'Lanzamiento oficial del portal web wiccolombia.com y estrategia digital de Women in Compliance Colombia',
      'Mesa de diálogo entre mujeres líderes en compliance, gestión de riesgos y consultoría empresarial en Colombia',
      'Conversatorio y conexión entre pares sobre proyectos, servicios y visibilidad en nichos empresariales de compliance',
      'Espacio de networking estratégico del 2do Desayuno de Women in Compliance Colombia en el Metropolitan Club',
      'Intervención de especialistas y oficiales de cumplimiento durante el 2do Desayuno WIC Colombia',
      'Reunión de la comunidad de mujeres en cumplimiento normativo, SAGRILAFT y PTEE en Bogotá',
      'Cierre de mesa y adelanto de próximos eventos presenciales y de formación en WIC Colombia',
      'Momento de relacionamiento profesional entre abogadas y consultoras de gobierno corporativo en Colombia',
      'Registro fotográfico oficial y testimonios del 2do Desayuno Women in Compliance Colombia en Bogotá',
      'Participante compartiendo experiencias de liderazgo femenino y ética corporativa durante el 2do Desayuno WIC Colombia',
      'Conversación cercana entre integrantes de la red Women in Compliance Colombia en el Metropolitan Club de Bogotá',
      'Mesa de networking y sala de diálogo con firmas aliadas Preciado Abogados y Cremades & Calvo-Sotelo en el 2do Desayuno WIC Colombia'
    ]
  }
};

export type ArticleBlockType = 'paragraph' | 'quote' | 'cards' | 'heading' | 'list' | 'image';

export interface ArticleBlock {
  id: string;
  type: ArticleBlockType;
  text?: string;
  headingLevel?: 'h2' | 'h3';
  card1Title?: string;
  card1Text?: string;
  card2Title?: string;
  card2Text?: string;
  items?: string[];
  imageUrl?: string;
  imageCaption?: string;
}

const FULL_ARTICLE_BLOCKS: ArticleBlock[] = [
  {
    id: 'blk-p1',
    type: 'paragraph',
    text: 'En muchas organizaciones, las funciones de Compliance y Gestión de Riesgos suelen incorporarse cuando una decisión ya fue tomada, un producto ya fue diseñado o un proyecto se encuentra próximo a implementarse. En ese escenario, su participación termina enfocándose en validar, observar o corregir, más que en contribuir estratégicamente a la decisión.'
  },
  {
    id: 'blk-p2',
    type: 'paragraph',
    text: 'Esta dinámica no responde necesariamente a una falta de interés, sino a una visión históricamente asociada a estas funciones: áreas orientadas principalmente al cumplimiento regulatorio, la mitigación de riesgos y la prevención de incumplimientos. Bajo este enfoque, su involucramiento suele activarse cuando existe una exigencia normativa específica, una observación pendiente o la necesidad de revisar impactos antes de una implementación.'
  },
  {
    id: 'blk-quote',
    type: 'quote',
    text: 'El reto es cambiar una lógica todavía frecuente: involucrar a Compliance y Gestión de Riesgos para cumplir una exigencia, en lugar de integrarlos como parte del proceso de toma de decisiones.'
  },
  {
    id: 'blk-h1',
    type: 'heading',
    text: 'Cuando la oportunidad marca la diferencia'
  },
  {
    id: 'blk-p3',
    type: 'paragraph',
    text: 'Una participación tardía de Compliance y Gestión de Riesgos puede generar un efecto que muchas veces pasa desapercibido: limita la capacidad de influir en decisiones ya encaminadas. Cuando proyectos, productos o iniciativas avanzan sin incorporar criterios de riesgo y cumplimiento desde etapas tempranas, el margen para anticipar impactos o proponer alternativas se reduce considerablemente.'
  },
  {
    id: 'blk-list',
    type: 'list',
    items: [
      'Identificación temprana de riesgos regulatorios en nuevos mercados.',
      'Reducción de costos por reprocesos en el diseño de productos.',
      'Fortalecimiento de la cultura ética desde la base de la operación.'
    ]
  },
  {
    id: 'blk-h2',
    type: 'heading',
    text: '¿Cómo avanzar hacia una participación más estratégica?'
  },
  {
    id: 'blk-p4',
    type: 'paragraph',
    text: 'Reconocer la importancia de una intervención temprana es solo el primer paso. El reto organizacional consiste en generar condiciones para que Compliance y Gestión de Riesgos participen oportunamente, aportando valor no solo desde el cumplimiento, sino también desde una mejor comprensión de los riesgos y sus impactos.'
  },
  {
    id: 'blk-cards',
    type: 'cards',
    card1Title: 'Integración Temprana',
    card1Text: 'Involucrar tempranamente a estas funciones en iniciativas relevantes permite una visión proactiva.',
    card2Title: 'Intervención Continua',
    card2Text: 'Fortalecer espacios de interacción con las líneas de negocio para una retroalimentación constante.'
  },
  {
    id: 'blk-h3',
    type: 'heading',
    text: 'Reflexión final'
  },
  {
    id: 'blk-p5',
    type: 'paragraph',
    text: 'El cumplimiento no debería perseguirse al final del proceso; debería suceder de forma natural como resultado de decisiones bien diseñadas desde el inicio.'
  }
];

function getArticleBlocks(art?: Partial<Article> | null): ArticleBlock[] {
  if (!art) {
    return FULL_ARTICLE_BLOCKS;
  }
  if (art.blocks && Array.isArray(art.blocks) && art.blocks.length > 0) {
    return art.blocks;
  }
  const res: ArticleBlock[] = [];
  if (art.content) {
    res.push({ id: 'blk-c1', type: 'paragraph', text: art.content });
  }
  if (art.quote) {
    res.push({ id: 'blk-q', type: 'quote', text: art.quote });
  }
  if (art.paragraph2) {
    res.push({ id: 'blk-c2', type: 'paragraph', text: art.paragraph2 });
  }
  if (art.card1Title || art.card2Title) {
    res.push({
      id: 'blk-cards',
      type: 'cards',
      card1Title: art.card1Title || 'Integración Temprana',
      card1Text: art.card1Text || 'Involucrar tempranamente a estas funciones en iniciativas relevantes permite una visión proactiva.',
      card2Title: art.card2Title || 'Intervención Continua',
      card2Text: art.card2Text || 'Fortalecer espacios de interacción con las líneas de negocio para una retroalimentación constante.'
    });
  }
  if (art.paragraph3) {
    res.push({ id: 'blk-c3', type: 'paragraph', text: art.paragraph3 });
  }
  if (res.length === 0) {
    return FULL_ARTICLE_BLOCKS;
  }
  return res;
}

export interface Article {
  id: string;
  title: string;
  category: string;
  categories?: string[];
  author: string;
  authorPhoto?: string;
  role: string;
  date: string;
  readTime: string;
  summary: string;
  image: string;
  status: string;
  blocks?: ArticleBlock[];
  content: string;
  quote?: string;
  paragraph2?: string;
  card1Title?: string;
  card1Text?: string;
  card2Title?: string;
  card2Text?: string;
  paragraph3?: string;
  videoUrl?: string;
}

const DEFAULT_ARTICLES: Article[] = [
  {
    id: "art-compliance-gobierno",
    title: "Compliance y buen gobierno corporativo",
    category: "Compliance",
    categories: ["Compliance", "Buen Gobierno Corporativo", "Gestión de Riesgos", "Ética e Integridad"],
    author: "Instituto Peruano de Compliance (IPC) & WIC Colombia",
    authorPhoto: "/Fotos/Miembros/ADRIANA PATRICIA GOMEZ BARAJAS.webp",
    role: "Alianza Estratégica & Aliado Institucional",
    date: "30 de Noviembre, 2026",
    readTime: "5 min de lectura",
    summary: "En muchas organizaciones, las funciones de Compliance y Gestión de Riesgos suelen incorporarse cuando una decisión ya fue tomada, un producto ya fue diseñado o un proyecto se encuentra próximo a implementarse. En ese escenario, su participación termina enfocándose en validar, observar o corregir, más que en contribuir estratégicamente a la decisión.",
    image: "/Fotos/Imagen para Inicio - 02.webp",
    status: "Publicado",
    content: "En muchas organizaciones, las funciones de Compliance y Gestión de Riesgos suelen incorporarse cuando una decisión ya fue tomada, un producto ya fue diseñado o un proyecto se encuentra próximo a implementarse. En ese escenario, su participación termina enfocándose en validar, observar o corregir, más que en contribuir estratégicamente a la decisión.",
    quote: "El reto es cambiar una lógica todavía frecuente: involucrar a Compliance y Gestión de Riesgos para cumplir una exigencia, en lugar de integrarlos como parte del proceso de toma de decisiones.",
    paragraph2: "Esta dinámica no responde necesariamente a una falta de interés, sino a una visión históricamente asociada a estas funciones: áreas orientadas principalmente al cumplimiento regulatorio, la mitigación de riesgos y la prevención de incumplimientos.",
    card1Title: "Integración Temprana",
    card1Text: "Involucrar tempranamente a estas funciones en iniciativas relevantes permite una visión proactiva.",
    card2Title: "Intervención Continua",
    card2Text: "Fortalecer espacios de interacción con las líneas de negocio para una retroalimentación constante.",
    paragraph3: "El cumplimiento no debería perseguirse al final del proceso; debería suceder de forma natural como resultado de decisiones bien diseñadas desde el inicio.",
    blocks: FULL_ARTICLE_BLOCKS
  }
];

// Autenticación 100% validada en servidor (MySQL + sesiones_admin Bearer Token)

// ── ENRUTAMIENTO SEO: cada sección tiene su propia URL, título y descripción ──
type AppTab = 'inicio' | 'miembros' | 'eventos' | 'contenido' | 'opentowork' | 'login' | '404' | 'unete';

const SITE_URL = 'https://wiccolombia.com';

const TAB_PATHS: Record<Exclude<AppTab, '404'>, string> = {
  inicio: '/',
  miembros: '/miembros',
  eventos: '/eventos',
  contenido: '/contenido',
  opentowork: '/opentowork',
  unete: '/unete',
  login: '/admin',
};

const TAB_META: Record<AppTab, { title: string; description: string }> = {
  inicio: {
    title: 'Women in Compliance Colombia | Red de Liderazgo, Ética y Gobierno Corporativo',
    description: 'Comunidad oficial y red profesional de mujeres líderes y abogadas en Colombia dedicadas a la ética empresarial, cumplimiento normativo (SAGRILAFT, PTEE) y gobierno corporativo.',
  },
  miembros: {
    title: 'Miembros y Afiliadas Fundadoras | WIC Colombia',
    description: 'Directorio de afiliadas fundadoras y miembros de Women in Compliance Colombia: abogadas, oficiales de cumplimiento y expertas en gobierno corporativo.',
  },
  eventos: {
    title: 'Eventos y Desayunos de Liderazgo | WIC Colombia',
    description: 'Agenda de eventos, desayunos ejecutivos y espacios de networking de alta dirección en compliance, riesgos y gobierno corporativo en Colombia.',
  },
  contenido: {
    title: 'Contenidos y Artículos de Compliance | WIC Colombia',
    description: 'Artículos técnicos, análisis y recursos sobre SAGRILAFT, SARLAFT, PTEE, anticorrupción, protección de datos y buen gobierno corporativo.',
  },
  opentowork: {
    title: 'Open to Work: Talento en Compliance | WIC Colombia',
    description: 'Directorio de talento Open to Work: consultoras, conferencistas y especialistas en cumplimiento normativo y gobierno corporativo disponibles para nuevos retos.',
  },
  unete: {
    title: 'Únete a WIC Colombia | Membresía y Afiliación',
    description: 'Postúlate a la red Women in Compliance Colombia. Conoce los planes de afiliación estándar y corporativa y sus beneficios.',
  },
  login: {
    title: 'Acceso Directivo | WIC Colombia',
    description: 'Panel de acceso para la junta directiva de WIC Colombia.',
  },
  '404': {
    title: 'Página no encontrada | WIC Colombia',
    description: 'La página que buscas no existe en Women in Compliance Colombia.',
  },
};

function getArticleSlug(art: Pick<Article, 'id'> & { slug?: string }): string {
  return (art.slug || art.id || '').trim();
}

function getArticleSlugFromLocation(): string | null {
  if (typeof window === 'undefined') return null;
  const path = window.location.pathname.replace(/\/+$/, '');
  const match = path.match(/^\/contenido\/([^/]+)$/i);
  if (!match) return null;
  try {
    return decodeURIComponent(match[1]);
  } catch {
    return match[1];
  }
}

function toAbsoluteAssetUrl(url?: string | null): string {
  const defaultOg = `${SITE_URL}/Fotos/Imagen%20para%20Inicio%20-%2001.jpg`;
  if (!url) return defaultOg;
  const clean = parseImageMeta(url).cleanUrl.trim();
  if (!clean || clean.startsWith('data:')) return defaultOg;
  if (/^https?:\/\//i.test(clean)) return clean;
  return `${SITE_URL}${encodeURI(clean.startsWith('/') ? clean : `/${clean}`)}`;
}

function getEventIdFromLocation(): string | null {
  if (typeof window === 'undefined') return null;
  const path = window.location.pathname.replace(/\/+$/, '');
  const match = path.match(/^\/eventos\/([^/]+)$/i);
  if (!match) return null;
  let token = match[1];
  try {
    token = decodeURIComponent(match[1]);
  } catch {
    token = match[1];
  }
  const normalized = token.toLowerCase();
  if (EVENTS_DATA[normalized]) return normalized;
  const bySlug = Object.values(EVENTS_DATA).find((ev) => ev.slug.toLowerCase() === normalized);
  return bySlug ? bySlug.id : null;
}

function getTabFromLocation(): AppTab {
  if (typeof window === 'undefined') return 'inicio';
  const { pathname, hash, search } = window.location;
  if (hash === '#admin' || new URLSearchParams(search).has('admin')) return 'login';
  if (hash === '#unete') return 'unete';
  const path = (pathname.replace(/\/+$/, '') || '/').toLowerCase();
  if (/^\/contenido\/[^/]+$/i.test(path)) return 'contenido';
  if (/^\/eventos\/[^/]+$/i.test(path) && getEventIdFromLocation()) return 'eventos';
  const match = (Object.keys(TAB_PATHS) as Exclude<AppTab, '404'>[]).find((t) => TAB_PATHS[t] === path);
  return match ?? '404';
}

function setMetaTag(selector: string, attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

const TAB_BREADCRUMB_NAMES: Record<Exclude<AppTab, 'login' | '404'>, string> = {
  inicio: 'Inicio',
  miembros: 'Miembros y Afiliadas',
  eventos: 'Eventos',
  contenido: 'Contenidos',
  opentowork: 'Open to Work',
  unete: 'Únete a WIC',
};

function isPlainLeftClick(e: { metaKey: boolean; ctrlKey: boolean; shiftKey: boolean; altKey: boolean; button: number }): boolean {
  return !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0;
}

const MONTHS_SHORT_ES = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
const MONTHS_LONG_ES = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];

function parseValidDate(input?: string | Date | null): Date {
  if (!input) return new Date();
  if (input instanceof Date) return isNaN(input.getTime()) ? new Date() : input;
  const normalized = input.includes(' ') && !input.includes('T') ? input.replace(' ', 'T') : input;
  const parsed = new Date(normalized);
  return isNaN(parsed.getTime()) ? new Date() : parsed;
}

function formatShortDateEs(input?: string | Date | null): string {
  const d = parseValidDate(input);
  const day = String(d.getDate()).padStart(2, '0');
  return `${day} ${MONTHS_SHORT_ES[d.getMonth()]} ${d.getFullYear()}`;
}

function formatLongDateEs(input?: string | Date | null): string {
  const d = parseValidDate(input);
  return `${d.getDate()} de ${MONTHS_LONG_ES[d.getMonth()]}, ${d.getFullYear()}`;
}

function formatLastEditedEs(input?: string | Date | null): string {
  const d = parseValidDate(input);
  const now = new Date();
  const isSameDay =
    d.getFullYear() === now.getFullYear() &&
    d.getMonth() === now.getMonth() &&
    d.getDate() === now.getDate();

  let hours = d.getHours();
  const minutes = String(d.getMinutes()).padStart(2, '0');
  const ampm = hours >= 12 ? 'PM' : 'AM';
  hours = hours % 12 || 12;
  const timeStr = `${String(hours).padStart(2, '0')}:${minutes} ${ampm}`;

  if (isSameDay) {
    return `Hoy, ${timeStr}`;
  }
  return `${formatShortDateEs(d)}, ${timeStr}`;
}

type CoverFormat = 'horizontal' | 'vertical' | 'cuadrada';

function parseImageMeta(
  url?: string | null,
  defaultPos: { x: number; y: number } = { x: 50, y: 50 },
  defaultFmt: CoverFormat = 'horizontal'
): { cleanUrl: string; x: number; y: number; format: CoverFormat; objectPosition: string } {
  if (!url) {
    return {
      cleanUrl: '',
      x: defaultPos.x,
      y: defaultPos.y,
      format: defaultFmt,
      objectPosition: `${defaultPos.x}% ${defaultPos.y}%`,
    };
  }
  if (url.startsWith('data:')) {
    return {
      cleanUrl: url,
      x: defaultPos.x,
      y: defaultPos.y,
      format: defaultFmt,
      objectPosition: `${defaultPos.x}% ${defaultPos.y}%`,
    };
  }
  const hashIdx = url.indexOf('#');
  if (hashIdx === -1) {
    return {
      cleanUrl: url,
      x: defaultPos.x,
      y: defaultPos.y,
      format: defaultFmt,
      objectPosition: `${defaultPos.x}% ${defaultPos.y}%`,
    };
  }
  const cleanUrl = url.slice(0, hashIdx);
  const params = new URLSearchParams(url.slice(hashIdx + 1));
  let x = defaultPos.x;
  let y = defaultPos.y;
  const posParam = params.get('pos');
  if (posParam) {
    const [px, py] = posParam.split(',').map(Number);
    if (!isNaN(px)) x = Math.max(0, Math.min(100, Math.round(px)));
    if (!isNaN(py)) y = Math.max(0, Math.min(100, Math.round(py)));
  }
  const fmtParam = params.get('fmt');
  const format: CoverFormat =
    fmtParam === 'vertical' || fmtParam === 'cuadrada' || fmtParam === 'horizontal'
      ? fmtParam
      : defaultFmt;

  return {
    cleanUrl,
    x,
    y,
    format,
    objectPosition: `${x}% ${y}%`,
  };
}

function buildImageUrlWithMeta(url: string, x: number, y: number, format?: CoverFormat): string {
  if (!url || url.startsWith('data:')) return url;
  const base = url.split('#')[0];
  const rx = Math.max(0, Math.min(100, Math.round(x)));
  const ry = Math.max(0, Math.min(100, Math.round(y)));
  const parts = [`pos=${rx},${ry}`];
  if (format) parts.push(`fmt=${format}`);
  return `${base}#${parts.join('&')}`;
}

export function App() {
  // Estados reactivos dinámicos con persistencia real en localStorage entre Intranet y Web Pública
  const [membersList, setMembersList] = useState<Member[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('wic_members_db_v2') || localStorage.getItem('wic_members_db_v1');
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed) && parsed.length > 0) {
            // Asegurar que las fundadoras tengan isFoundingMember: true siempre incluso con caché anterior
            return parsed.map((m: Member) => {
              const isFounder = m.isFoundingMember === true ||
                (m.role && (m.role.toUpperCase().includes('FUNDADORA') || m.role.toUpperCase().includes('PRESIDENTA'))) ||
                ['adriana-gomez', 'maria-paula-rueda', 'liz-marcela-bejarano', 'yolima-bautista'].includes(m.id);
              return { ...m, isFoundingMember: isFounder };
            });
          }
        } catch (e) {
          console.error("Error al cargar miembros desde localStorage", e);
        }
      }
    }
    return MEMBERS_DATA;
  });

  const [articlesList, setArticlesList] = useState<Article[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('wic_articles_db_v1');
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed) && parsed.length > 0) {
            // Sincronizar y actualizar con la nota completa estructurada de la web si faltan bloques
            const hasComplete = parsed.some((a: Article) => a.id === "art-compliance-gobierno" && a.blocks && a.blocks.length >= 10);
            if (!hasComplete) {
              const updated = [DEFAULT_ARTICLES[0], ...parsed.filter((a: Article) => a.id !== "art-compliance-gobierno")];
              localStorage.setItem('wic_articles_db_v1', JSON.stringify(updated));
              return updated;
            }
            return parsed;
          }
        } catch (e) {
          console.error("Error al cargar articulos desde localStorage", e);
        }
      }
      localStorage.setItem('wic_articles_db_v1', JSON.stringify(DEFAULT_ARTICLES));
    }
    return DEFAULT_ARTICLES;
  });

  // Guardar dinámicamente en localStorage cada cambio
  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('wic_members_db_v2', JSON.stringify(membersList));
      try { localStorage.removeItem('wic_members_db_v1'); } catch (_) {}
    }
  }, [membersList]);

  // Sincronizar directorio de socias desde la API de HostGator (con fallback resiliente)
  useEffect(() => {
    let isMounted = true;
    getSocias().then(data => {
      if (isMounted && Array.isArray(data) && data.length > 0) {
        setMembersList(data);
      }
    }).catch(err => {
      console.warn('[WIC Sync] Usando fallback local para socias:', err);
    });
    return () => { isMounted = false; };
  }, []);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('wic_articles_db_v1', JSON.stringify(articlesList));
    }
  }, [articlesList]);

  const [articlesLoaded, setArticlesLoaded] = useState(false);

  // Sincronizar artículos públicos del blog desde la API de HostGator (sin exponer borradores al público)
  useEffect(() => {
    let isMounted = true;
    getArticulos(false).then(data => {
      if (isMounted && Array.isArray(data) && data.length > 0) {
        setArticlesList(data);
      }
    }).catch(err => {
      console.warn('[WIC Sync] Usando fallback local para artículos:', err);
    }).finally(() => {
      if (isMounted) setArticlesLoaded(true);
    });
    return () => { isMounted = false; };
  }, []);

  const [activeTab, setActiveTab] = useState<AppTab>(getTabFromLocation);
  const [unetePlanSelected, setUnetePlanSelected] = useState<'estandar' | 'corporativa'>('estandar');
  const [uneteFormData, setUneteFormData] = useState({
    name: '',
    email: '',
    phone: '',
    experience: '4 - 7 años',
    plan: 'Afiliación Estándar WIC ($100 USD)',
    company: '',
    linkedin: ''
  });
  const [uneteFormSubmitted, setUneteFormSubmitted] = useState(false);
  const [openToWorkCategory, setOpenToWorkCategory] = useState('Todas');
  const [selectedAnuncio, setSelectedAnuncio] = useState<AnuncioItem | null>(null);

  const filteredAnuncios = useMemo(() => {
    if (openToWorkCategory === 'Todas') return ANUNCIOS_DATA;
    const matches = ANUNCIOS_DATA.filter(a => 
      a.category.toLowerCase().includes(openToWorkCategory.toLowerCase()) || 
      openToWorkCategory.toLowerCase().includes(a.category.toLowerCase())
    );
    return matches.length > 0 ? matches : ANUNCIOS_DATA;
  }, [openToWorkCategory]);
  const [showOpenToWorkModal, setShowOpenToWorkModal] = useState(false);
  const [openToWorkFormData, setOpenToWorkFormData] = useState({ name: '', email: '', role: '', details: '' });
  const [openToWorkFormSubmitted, setOpenToWorkFormSubmitted] = useState(false);
  const [auditProgress, setAuditProgress] = useState<number | null>(null);
  const [auditStatusText, setAuditStatusText] = useState<string>('');

  const runAuditDemo = () => {
    setAuditProgress(10);
    setAuditStatusText('Iniciando rastreo de trazabilidad URL...');
    setTimeout(() => {
      setAuditProgress(45);
      setAuditStatusText('Evaluando matriz de riesgos y cumplimiento normativo SAGRILAFT & PTEE...');
    }, 700);
    setTimeout(() => {
      setAuditProgress(80);
      setAuditStatusText('Consultando registros de gobernanza corporativa en WIC Colombia...');
    }, 1400);
    setTimeout(() => {
      setAuditProgress(100);
      setAuditStatusText('DICTAMEN FINAL: Infracción de Ruta Detectada (Código 404). El enlace solicitado se encuentra fuera del mapa normativo.');
    }, 2200);
  };
  const [currentSlide, setCurrentSlide] = useState(0);
  const [eventSlide, setEventSlide] = useState(0);
  const [selectedMember, setSelectedMember] = useState<Member | null>(null);
  const [searchMember, setSearchMember] = useState('');
  const [selectedTag, setSelectedTag] = useState<string>('Todos');
  const [isTagDropdownOpen, setIsTagDropdownOpen] = useState<boolean>(false);

  const getTargetMember = (anuncio: AnuncioItem | null): Member | null => {
    if (!anuncio) return null;
    if (anuncio.memberId) {
      const found = membersList.find(m => m.id === anuncio.memberId);
      if (found) return found;
    }
    if (anuncio.id === 'anuncio-1') {
      return membersList.find(m => m.id === 'maria-paula-rueda' || m.name.toLowerCase().includes('rueda') || m.name.toLowerCase().includes('paula')) || null;
    }
    if (anuncio.id === 'anuncio-2') {
      return membersList.find(m => m.id === 'yolima-bautista' || m.name.toLowerCase().includes('yolima') || m.name.toLowerCase().includes('bautista')) || null;
    }
    if (anuncio.id === 'anuncio-3') {
      return membersList.find(m => m.id === 'liz-marcela-bejarano' || m.name.toLowerCase().includes('liz') || m.name.toLowerCase().includes('bejarano')) || null;
    }
    if (anuncio.id === 'anuncio-4') {
      return membersList.find(m => m.id === 'adriana-gomez' || m.name.toLowerCase().includes('adriana')) || null;
    }
    return null;
  };

  const getAnuncioForMember = (member: Member | null): AnuncioItem | null => {
    if (!member) return null;
    const foundByMemberId = ANUNCIOS_DATA.find(a => a.memberId === member.id);
    if (foundByMemberId) return foundByMemberId;
    const n = member.name.toLowerCase();
    if (n.includes('adriana')) return ANUNCIOS_DATA.find(a => a.id === 'anuncio-4') || null;
    if (n.includes('rueda') || n.includes('paula')) return ANUNCIOS_DATA.find(a => a.id === 'anuncio-1') || null;
    if (n.includes('yolima') || n.includes('bautista')) return ANUNCIOS_DATA.find(a => a.id === 'anuncio-2') || null;
    if (n.includes('liz') || n.includes('bejarano')) return ANUNCIOS_DATA.find(a => a.id === 'anuncio-3') || null;
    return ANUNCIOS_DATA[0];
  };

  const handleAnuncioClick = (anuncio: AnuncioItem) => {
    setSelectedAnuncio(anuncio);
  };

  const [searchArticle, setSearchArticle] = useState('');
  const [selectedArticleCategory, setSelectedArticleCategory] = useState('Todas');
  const [isMobileAreaDropdownOpen, setIsMobileAreaDropdownOpen] = useState(false);
  const [articlePage, setArticlePage] = useState(1);
  const [articleFormSubmitted, setArticleFormSubmitted] = useState(false);
  const [articleFormData, setArticleFormData] = useState({ name: '', email: '', message: '' });

  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const openArticleDetail = (art: Article) => {
    setSelectedArticle(art);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const availableMemberTags = useMemo(() => {
    const tagSet = new Set<string>();
    
    // Tags de MEMBERS_DATA
    MEMBERS_DATA.forEach(m => {
      (m.tags || []).forEach(t => { if (t) tagSet.add(t); });
    });

    // Tags de miembros cargados dinámicamente
    membersList.forEach(m => {
      (m.tags || []).forEach(t => { if (t) tagSet.add(t); });
    });

    return Array.from(tagSet).sort();
  }, [membersList]);
  const [viewingEventDetail, setViewingEventDetail] = useState<boolean>(() => Boolean(getEventIdFromLocation()));
  const [activeEventId, setActiveEventId] = useState<string>(() => getEventIdFromLocation() || 'desayuno-1');
  const [showTerminosModal, setShowTerminosModal] = useState(false);
  const [showPrivacidadModal, setShowPrivacidadModal] = useState(false);

  const openEventDetail = (eventId: string) => {
    setActiveEventId(eventId);
    setViewingEventDetail(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentEvent = EVENTS_DATA[activeEventId] || EVENTS_DATA['desayuno-1'];
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(() => hasValidAdminSession());
  const [currentAdminUser, setCurrentAdminUser] = useState<string>(() => getStoredAdminUser());

  // Estados de Solicitudes y Formularios Públicos
  const [solicitudesList, setSolicitudesList] = useState<SolicitudItem[]>([]);
  const [isLoadingSolicitudes, setIsLoadingSolicitudes] = useState(false);
  const [solicitudesBackendPending, setSolicitudesBackendPending] = useState(false);
  const [solicitudesFilter, setSolicitudesFilter] = useState<'todas' | 'pendientes' | 'afiliacion' | 'opentowork' | 'articulo'>('todas');
  const [confirmDeleteSolicitudId, setConfirmDeleteSolicitudId] = useState<number | null>(null);
  const [updatingSolicitudId, setUpdatingSolicitudId] = useState<number | null>(null);
  const [isSubmittingArticleForm, setIsSubmittingArticleForm] = useState(false);
  const [isSubmittingOtwForm, setIsSubmittingOtwForm] = useState(false);
  const [isSubmittingUneteForm, setIsSubmittingUneteForm] = useState(false);
  const [otwQuickEmail, setOtwQuickEmail] = useState('');
  const [isSubmittingOtwQuick, setIsSubmittingOtwQuick] = useState(false);

  const refreshSolicitudes = async () => {
    if (!hasValidAdminSession()) return;
    setIsLoadingSolicitudes(true);
    try {
      const res = await getSolicitudes();
      setSolicitudesList(res.items);
      setSolicitudesBackendPending(Boolean(res.backendNeedsUpdate));
    } finally {
      setIsLoadingSolicitudes(false);
    }
  };

  // Al autenticarse en Admin Portal, cargar borradores y bandeja de solicitudes
  useEffect(() => {
    if (!isLoggedIn) return;
    getArticulos(true).then(data => {
      if (Array.isArray(data) && data.length > 0) {
        setArticlesList(data);
      }
    }).catch(() => {});
    refreshSolicitudes();
  }, [isLoggedIn]);

  // Cerrar sesión automáticamente si el servidor invalida o expira el token Bearer
  useEffect(() => {
    const onUnauthorized = () => {
      setIsLoggedIn(false);
      setAdminToast({
        title: 'Sesión expirada',
        subtitle: 'Por seguridad, vuelve a iniciar sesión en el Admin Portal.',
        type: 'error',
      });
    };
    window.addEventListener('wic-admin-unauthorized', onUnauthorized);
    return () => window.removeEventListener('wic-admin-unauthorized', onUnauthorized);
  }, []);

  const handleLogout = () => {
    setIsLoggedIn(false);
    setLoginPassword('');
    setLoginError('');
    logoutAdminApi().catch(() => {});
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    setIsLoggingIn(true);

    const trimmedEmail = loginEmail.trim().toLowerCase();

    try {
      const apiAuth = await loginAdminApi(trimmedEmail, loginPassword);
      if (apiAuth.success && apiAuth.token) {
        const userName = apiAuth.user?.name || apiAuth.user?.nombre || 'Comité Directivo WIC Colombia';
        saveAdminSession(apiAuth.token, userName, rememberMe);
        setCurrentAdminUser(userName);
        setIsLoggedIn(true);
        setLoginError('');
        setLoginPassword('');
        return;
      }
      setLoginError(apiAuth.error || 'Credenciales incorrectas. Verifique el correo y la contraseña autorizados para WIC Colombia.');
    } catch {
      setLoginError('No se pudo conectar con el servidor de autenticación. Intente nuevamente.');
    } finally {
      setIsLoggingIn(false);
    }
  };
  const [isScrolled, setIsScrolled] = useState(false);
  const [adminSubTab, setAdminSubTab] = useState<'dashboard' | 'blog-list' | 'blog-editor' | 'members-list' | 'member-editor' | 'solicitudes'>('dashboard');
  const [memberPhoto, setMemberPhoto] = useState<string | null>(null);
  
  // Estado para edición o creación de miembro con soporte completo de tags y campos
  const [editingMember, setEditingMember] = useState<Member | null>(null);
  const [memberTags, setMemberTags] = useState<string[]>([]);
  const [memberIsFounder, setMemberIsFounder] = useState<boolean>(false);
  const [newTagInput, setNewTagInput] = useState<string>('');
  const [isAddingTag, setIsAddingTag] = useState<boolean>(false);
  const [isSavingMember, setIsSavingMember] = useState<boolean>(false);
  const [isUploadingMemberPhoto, setIsUploadingMemberPhoto] = useState<boolean>(false);
  const [confirmDeleteMemberId, setConfirmDeleteMemberId] = useState<string | null>(null);
  const [confirmDeleteArticleId, setConfirmDeleteArticleId] = useState<string | null>(null);
  const [confirmDeleteInEditor, setConfirmDeleteInEditor] = useState<boolean>(false);
  const [deletingItemId, setDeletingItemId] = useState<string | null>(null);
  const [adminToast, setAdminToast] = useState<{ title: string; subtitle?: string; type: 'success' | 'error' } | null>(null);

  useEffect(() => {
    setConfirmDeleteMemberId(null);
    setConfirmDeleteArticleId(null);
    setConfirmDeleteInEditor(false);
    setConfirmDeleteSolicitudId(null);
  }, [adminSubTab]);

  const showAdminToast = (title: string, subtitle?: string, type: 'success' | 'error' = 'success') => {
    setAdminToast({ title, subtitle, type });
  };

  useEffect(() => {
    if (!adminToast) return;
    const timer = setTimeout(() => setAdminToast(null), 5000);
    return () => clearTimeout(timer);
  }, [adminToast]);
  
  // Estado para edición o creación de artículo
  const [editingArticle, setEditingArticle] = useState<Article | null>(null);
  const [articleCover, setArticleCover] = useState<string | null>(null);
  const [editorBlocks, setEditorBlocks] = useState<ArticleBlock[]>(() => getArticleBlocks(null));
  const [editorStatus, setEditorStatus] = useState<string>('Publicado');
  const [editorCategory, setEditorCategory] = useState<string>('Gestión de Riesgos');
  const [isStatusDropdownOpen, setIsStatusDropdownOpen] = useState<boolean>(false);
  const [isCategoryDropdownOpen, setIsCategoryDropdownOpen] = useState<boolean>(false);
  const [coverFormat, setCoverFormat] = useState<CoverFormat>('horizontal');
  const [coverPos, setCoverPos] = useState<{ x: number; y: number }>({ x: 50, y: 50 });
  const [isDraggingCover, setIsDraggingCover] = useState<boolean>(false);
  const [coverDragOrigin, setCoverDragOrigin] = useState<{ clientX: number; clientY: number; startX: number; startY: number } | null>(null);
  const [memberPhotoPos, setMemberPhotoPos] = useState<{ x: number; y: number }>({ x: 50, y: 15 });
  const [isDraggingMemberPhoto, setIsDraggingMemberPhoto] = useState<boolean>(false);
  const [memberDragOrigin, setMemberDragOrigin] = useState<{ clientX: number; clientY: number; startX: number; startY: number } | null>(null);
  const [adminPreviewOrigin, setAdminPreviewOrigin] = useState<'blog-editor' | 'blog-list' | 'members-list' | 'member-editor' | null>(null);
  const [isPreviewUnsavedNew, setIsPreviewUnsavedNew] = useState<boolean>(false);

  useEffect(() => {
    setEditorStatus(editingArticle?.status || 'Publicado');
    setEditorCategory(editingArticle?.category || 'Gestión de Riesgos');
    const meta = parseImageMeta(editingArticle?.image, { x: 50, y: 50 }, 'horizontal');
    setCoverFormat(meta.format);
    setCoverPos({ x: meta.x, y: meta.y });
    setIsStatusDropdownOpen(false);
    setIsCategoryDropdownOpen(false);
  }, [editingArticle?.id]);

  useEffect(() => {
    const mMeta = parseImageMeta(editingMember?.photo, { x: 50, y: 15 });
    setMemberPhotoPos({ x: mMeta.x, y: mMeta.y });
  }, [editingMember?.id]);

  // ── CUENTA REGRESIVA REAL hacia el evento (24 Nov 2026) ──
  const eventDate = new Date('2026-11-24T08:00:00');
  const [countdown, setCountdown] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  useEffect(() => {
    const tick = () => {
      const now = new Date();
      const diff = eventDate.getTime() - now.getTime();
      if (diff <= 0) { setCountdown({ days: 0, hours: 0, minutes: 0, seconds: 0 }); return; }
      setCountdown({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((diff % (1000 * 60)) / 1000),
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);



  // Scroll listener for sticky transparent-to-white navbar (apenas se escrolee > 10px)
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Tracking de posición del mouse para animación interactiva de orbes/círculos en el background de Open to Work
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (activeTab !== 'opentowork') return;

    const handleMouseMove = (e: MouseEvent) => {
      const centerX = window.innerWidth / 2;
      const centerY = window.innerHeight / 2;
      const offX = (e.clientX - centerX) / centerX;
      const offY = (e.clientY - centerY) / centerY;
      setMouseOffset({ x: offX, y: offY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [activeTab]);

  // Event Hero Slides (Auto Carousel for Eventos - vista general original)
  const eventSlides = [
    '/Fotos/Imagen portada Evento - Desayuno - 06.webp',
    '/Fotos/Imagen para Inicio - Eventos 04.webp',
    '/Fotos/Imagen para Miniatura de Evento - 05.webp',
    '/Fotos/Imagen para Inicio - 02.webp'
  ];

  // Event Auto slide
  useEffect(() => {
    const timer = setInterval(() => {
      setEventSlide((prev) => (prev + 1) % eventSlides.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [eventSlides.length]);

  // Autoplay para el Hero Carousel Principal de Inicio (cambio automático cada 10 segundos según indicación)
  useEffect(() => {
    if (activeTab !== 'inicio') return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % 3); // 3 slides en el Hero principal
    }, 10000);
    return () => clearInterval(timer);
  }, [activeTab]);

  // Hero Slider Data con saltos de línea exactos y textos en sentence case
  const slides = [
    {
      image: '/Fotos/Imagen para Inicio - 01.webp',
      titleText: 'Tu experiencia es poder. Es hora de que el mundo te conozca.',
      title: <>Tu experiencia es poder.<br />Es hora de que el mundo te conozca.</>,
      subtitle: 'Lo que sabes hacer es valioso. Conecta con tomadores de decisiones, comparte tu visión, cierra alianzas estratégicas y pon tu consultoría en el centro del radar.',
      btnText: 'Ser parte de WIC',
      action: () => {
        setActiveTab('unete');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    {
      image: '/Fotos/Imagen para Inicio - 02.webp',
      titleText: 'No camines sola. Encuentra tu equipo en el compliance.',
      title: <>No camines sola. Encuentra<br />tu equipo en el compliance.</>,
      subtitle: 'Accede a mentorías de alto nivel, visibiliza tus servicios profesionales y abre las puertas directivas que tu carrera merece con el respaldo absoluto de la red.',
      btnText: 'Explorar el directorio de miembros',
      action: () => setActiveTab('miembros')
    },
    {
      image: '/Fotos/Imagen para Inicio - 03.webp',
      titleText: 'Conecta, aprende y comparte en nuestros espacios de encuentro.',
      title: <>Conecta, aprende y comparte<br />en nuestros espacios de encuentro.</>,
      subtitle: 'Espacios de alta dirección, desayunos ejecutivos exclusivos y oportunidades reales de negocio diseñadas para las mujeres que están liderando el cumplimiento normativo en Colombia.',
      btnText: 'Próximos eventos',
      action: () => setActiveTab('eventos')
    }
  ];

  const initialArticleSlugRef = useRef<string | null>(getArticleSlugFromLocation());
  const articlesListRef = useRef<Article[]>(articlesList);
  useEffect(() => {
    articlesListRef.current = articlesList;
  }, [articlesList]);

  // ── DEEP LINK DE ARTÍCULOS: abre /contenido/:slug al cargar o sincronizar con MySQL ──
  useEffect(() => {
    const targetSlug = initialArticleSlugRef.current;
    if (!targetSlug || activeTab !== 'contenido' || adminPreviewOrigin) return;
    const match = articlesList.find((a) => {
      const slug = getArticleSlug(a).toLowerCase();
      return slug === targetSlug.toLowerCase() || a.id.toLowerCase() === targetSlug.toLowerCase();
    });
    if (match) {
      setSelectedArticle(match);
      initialArticleSlugRef.current = null;
    } else if (articlesLoaded) {
      initialArticleSlugRef.current = null;
    }
  }, [activeTab, articlesList, articlesLoaded, adminPreviewOrigin]);

  // ── ROUTER: botones atrás/adelante del navegador y cambios de hash (#admin, #unete) ──
  useEffect(() => {
    const syncFromUrl = () => {
      const nextTab = getTabFromLocation();
      setActiveTab(nextTab);
      const evId = getEventIdFromLocation();
      if (nextTab === 'eventos' && evId) {
        setActiveEventId(evId);
        setViewingEventDetail(true);
      } else {
        setViewingEventDetail(false);
      }
      const slug = getArticleSlugFromLocation();
      if (nextTab === 'contenido' && slug) {
        const match = articlesListRef.current.find((a) => {
          const aSlug = getArticleSlug(a).toLowerCase();
          return aSlug === slug.toLowerCase() || a.id.toLowerCase() === slug.toLowerCase();
        });
        setSelectedArticle(match || null);
      } else {
        setSelectedArticle(null);
      }
    };
    window.addEventListener('popstate', syncFromUrl);
    window.addEventListener('hashchange', syncFromUrl);
    return () => {
      window.removeEventListener('popstate', syncFromUrl);
      window.removeEventListener('hashchange', syncFromUrl);
    };
  }, []);

  // ── SEO: al cambiar de sección, artículo o evento se actualiza la URL, título, descripción, Open Graph, canónica, BreadcrumbList y Article JSON-LD ──
  useEffect(() => {
    const isReadingPublicArticle = activeTab === 'contenido' && Boolean(selectedArticle) && !adminPreviewOrigin;
    const isViewingPublicEvent = activeTab === 'eventos' && viewingEventDetail && Boolean(currentEvent);
    const waitingInitialArticle = activeTab === 'contenido' && !selectedArticle && Boolean(initialArticleSlugRef.current);
    const articleSlug = isReadingPublicArticle && selectedArticle ? getArticleSlug(selectedArticle) : null;
    const resolvedPath = activeTab === '404'
      ? '/'
      : articleSlug
        ? `/contenido/${encodeURIComponent(articleSlug)}`
        : isViewingPublicEvent && currentEvent
          ? `/eventos/${encodeURIComponent(currentEvent.slug || currentEvent.id)}`
          : TAB_PATHS[activeTab];

    if (activeTab !== '404' && !waitingInitialArticle && !adminPreviewOrigin) {
      const currentPath = window.location.pathname.replace(/\/+$/, '') || '/';
      if (currentPath.toLowerCase() !== resolvedPath.toLowerCase() || window.location.hash) {
        window.history.pushState({ tab: activeTab, articleSlug, eventId: isViewingPublicEvent ? currentEvent?.id : null }, '', resolvedPath);
      }
    }

    const baseMeta = TAB_META[activeTab];
    let pageTitle = baseMeta.title;
    let pageDescription = baseMeta.description;
    let pageImage = toAbsoluteAssetUrl(null);

    if (activeTab === 'contenido' && selectedArticle) {
      pageTitle = `${selectedArticle.title} | WIC Colombia`;
      pageDescription = selectedArticle.summary || baseMeta.description;
      pageImage = toAbsoluteAssetUrl(selectedArticle.image);
    } else if (activeTab === 'eventos' && viewingEventDetail && currentEvent) {
      pageTitle = `${currentEvent.title} | Eventos WIC Colombia`;
      pageDescription = currentEvent.subtitle || baseMeta.description;
    }

    const canonicalUrl = `${SITE_URL}${resolvedPath}`;
    document.title = pageTitle;
    setMetaTag('meta[name="description"]', 'name', 'description', pageDescription);
    setMetaTag('meta[name="robots"]', 'name', 'robots',
      activeTab === 'login' || activeTab === '404'
        ? 'noindex, follow'
        : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1');
    setMetaTag('meta[property="og:type"]', 'property', 'og:type', isReadingPublicArticle ? 'article' : 'website');
    setMetaTag('meta[property="og:title"]', 'property', 'og:title', pageTitle);
    setMetaTag('meta[property="og:description"]', 'property', 'og:description', pageDescription);
    setMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    setMetaTag('meta[property="og:image"]', 'property', 'og:image', pageImage);
    setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', pageTitle);
    setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', pageDescription);
    setMetaTag('meta[name="twitter:url"]', 'name', 'twitter:url', canonicalUrl);
    setMetaTag('meta[name="twitter:image"]', 'name', 'twitter:image', pageImage);

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;

    // Datos estructurados dinámicos BreadcrumbList para Google Search
    let bcScript = document.head.querySelector<HTMLScriptElement>('#wic-breadcrumb-jsonld');
    if (activeTab !== 'login' && activeTab !== '404') {
      if (!bcScript) {
        bcScript = document.createElement('script');
        bcScript.id = 'wic-breadcrumb-jsonld';
        bcScript.type = 'application/ld+json';
        document.head.appendChild(bcScript);
      }
      const items: Array<{ '@type': string; position: number; name: string; item: string }> = [
        { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${SITE_URL}/` },
      ];
      if (activeTab !== 'inicio') {
        items.push({
          '@type': 'ListItem',
          position: 2,
          name: TAB_BREADCRUMB_NAMES[activeTab],
          item: `${SITE_URL}${TAB_PATHS[activeTab]}`,
        });
      }
      if (isReadingPublicArticle && selectedArticle) {
        items.push({
          '@type': 'ListItem',
          position: 3,
          name: selectedArticle.title,
          item: canonicalUrl,
        });
      }
      bcScript.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: items,
      });
    } else if (bcScript) {
      bcScript.remove();
    }

    // Datos estructurados Article JSON-LD para publicaciones individuales
    let artScript = document.head.querySelector<HTMLScriptElement>('#wic-article-jsonld');
    if (isReadingPublicArticle && selectedArticle) {
      if (!artScript) {
        artScript = document.createElement('script');
        artScript.id = 'wic-article-jsonld';
        artScript.type = 'application/ld+json';
        document.head.appendChild(artScript);
      }
      artScript.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: selectedArticle.title,
        description: selectedArticle.summary || pageDescription,
        image: [pageImage],
        inLanguage: 'es-CO',
        articleSection: selectedArticle.category || 'Compliance',
        author: {
          '@type': 'Person',
          name: selectedArticle.author || 'WIC Colombia',
        },
        publisher: {
          '@type': 'Organization',
          name: 'Women in Compliance Colombia',
          logo: {
            '@type': 'ImageObject',
            url: `${SITE_URL}/Logo/LOGO%20WIC%20COLOMBIA%20-%20RGB%20-%2001.png`,
          },
        },
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': canonicalUrl,
        },
      });
    } else if (artScript) {
      artScript.remove();
    }
  }, [activeTab, selectedArticle, viewingEventDetail, currentEvent, adminPreviewOrigin]);

  // ── SCROLL REVEAL: IntersectionObserver robusto al cambiar de vista ──
  useEffect(() => {
    let observer: IntersectionObserver;

    const id1 = requestAnimationFrame(() => {
      const id2 = requestAnimationFrame(() => {
        observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
              }
            });
          },
          { threshold: 0.06, rootMargin: '0px 0px -30px 0px' }
        );

        document
          .querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale')
          .forEach((el) => {
            el.classList.remove('visible');
            observer.observe(el);
          });
      });
      return id2;
    });

    return () => {
      cancelAnimationFrame(id1);
      if (observer) observer.disconnect();
    };
  }, [activeTab, viewingEventDetail]);

  // ── Observa tarjetas nuevas montadas por filtros dinámicos sin ocultar las ya visibles ──
  useEffect(() => {
    let observer: IntersectionObserver;
    const id = requestAnimationFrame(() => {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.02 }
      );
      document
        .querySelectorAll('.reveal:not(.visible), .reveal-left:not(.visible), .reveal-right:not(.visible), .reveal-scale:not(.visible)')
        .forEach((el) => observer.observe(el));
    });
    return () => {
      cancelAnimationFrame(id);
      if (observer) observer.disconnect();
    };
  }, [openToWorkCategory, searchMember, selectedTag, searchArticle, selectedArticleCategory, articlePage]);



  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', paddingTop: (adminPreviewOrigin && activeTab !== 'login') ? '62px' : 0 }}>
      
      {/* BARRA SUPERIOR GRUESA AMARILLA PARA SALIR DE LA VISTA PREVIA (INTRANET) */}
      {adminPreviewOrigin && activeTab !== 'login' && (
        <div
          role="region"
          aria-label="Modo vista previa"
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            minHeight: '62px',
            backgroundColor: '#FACC15',
            borderBottom: '3px solid #CA8A04',
            color: '#0A1128',
            zIndex: 1200,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0.6rem 1.5rem',
            gap: '1rem',
            flexWrap: 'wrap',
            boxShadow: '0 8px 28px rgba(10, 17, 40, 0.32)'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem', fontWeight: '800', fontSize: '0.9rem', letterSpacing: '0.3px' }}>
            <span style={{
              backgroundColor: '#0A1128',
              color: '#FACC15',
              padding: '0.28rem 0.65rem',
              borderRadius: '6px',
              fontSize: '0.72rem',
              fontWeight: '900',
              letterSpacing: '1px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.35rem'
            }}>
              <Eye size={14} /> VISTA PREVIA
            </span>
            <span>Estás visualizando cómo se verá esta publicación en el portal público.</span>
          </div>

          <button
            type="button"
            onClick={() => {
              const targetSubTab = adminPreviewOrigin;
              setAdminPreviewOrigin(null);
              setSelectedArticle(null);
              setActiveTab('login');
              setAdminSubTab(targetSubTab);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            style={{
              backgroundColor: '#0A1128',
              color: '#FACC15',
              border: '2px solid #0A1128',
              borderRadius: '9999px',
              padding: '0.55rem 1.4rem',
              fontSize: '0.84rem',
              fontWeight: '800',
              letterSpacing: '0.5px',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.45rem',
              boxShadow: '0 4px 14px rgba(10, 17, 40, 0.25)',
              textTransform: 'uppercase'
            }}
          >
            <ArrowLeft size={16} /> Salir de la vista previa
          </button>
        </div>
      )}

      {/* UN SOLO NAVBAR COMPONENTE UNIFICADO PARA TODA LA WEB */}
      {/* TRANSPARENTE EN TOP (0px scroll) Y SE PONE BLANCO CON LOGO NORMAL AL ESCROLEAR */}
      {activeTab !== 'login' && (
        <header 
          className={isScrolled ? 'scrolled' : ''}
          style={{ 
            backgroundColor: activeTab === 'opentowork' ? (isScrolled ? 'rgba(7, 6, 10, 0.95)' : 'transparent') : ((isScrolled || activeTab === 'unete') ? '#FFFFFF' : 'transparent'), 
            borderBottom: activeTab === 'opentowork' ? (isScrolled ? '1px solid rgba(255, 255, 255, 0.1)' : 'none') : ((isScrolled || activeTab === 'unete') ? '1px solid #E2E8F0' : 'none'), 
            position: 'fixed', 
            top: adminPreviewOrigin ? '62px' : 0, 
            left: 0,
            right: 0,
            zIndex: 50,
            transition: 'all 0.2s ease',
            boxShadow: activeTab === 'opentowork' ? (isScrolled ? '0 4px 25px rgba(0,0,0,0.5)' : 'none') : ((isScrolled || activeTab === 'unete') ? '0 4px 20px rgba(0,0,0,0.08)' : 'none'),
            backdropFilter: activeTab === 'opentowork' ? (isScrolled ? 'blur(12px)' : 'none') : 'none'
          }}
        >
          <div style={{ 
            maxWidth: '1280px', 
            margin: '0 auto', 
            padding: '0.8rem 1.5rem', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'space-between' 
          }}>
            
            {/* LOGO WIC (BLANCO EN TOP TRANSPARENTE, NORMAL AL ESCROLEAR) */}
            <a 
              href="/"
              onClick={(e) => {
                if (isPlainLeftClick(e)) {
                  e.preventDefault();
                  setActiveTab('inicio');
                  setViewingEventDetail(false);
                  setSelectedArticle(null);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }
              }} 
              style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.75rem', textDecoration: 'none' }}
            >
              <img 
                src="/Logo/Logo WIC COL  (1).webp" 
                alt="Logo WIC Colombia" 
                style={{ 
                  height: '46px', 
                  objectFit: 'contain',
                  filter: activeTab === 'opentowork' ? 'brightness(0) invert(1)' : ((isScrolled || activeTab === 'unete') ? 'none' : 'brightness(0) invert(1)'),
                  transition: 'all 0.2s ease'
                }} 
              />
            </a>

            {/* NAVIGATION LINKS (DESKTOP) */}
            <nav className="desktop-nav-menu" style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
              {(['inicio', 'eventos', 'opentowork', 'contenido', 'miembros'] as const).map((tab) => (
                <a
                  key={tab}
                  href={TAB_PATHS[tab]}
                  aria-current={activeTab === tab ? 'page' : undefined}
                  className={`nav-link ${activeTab === tab ? 'active' : ''} ${activeTab !== 'opentowork' && !isScrolled && activeTab !== 'unete' ? 'transparent-mode' : ''}`}
                  onClick={(e) => {
                    if (isPlainLeftClick(e)) {
                      e.preventDefault();
                      setActiveTab(tab);
                      setViewingEventDetail(false);
                      setSelectedArticle(null);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }
                  }}
                  style={activeTab === 'opentowork' ? {
                    color: activeTab === tab ? '#FFFFFF' : '#94A3B8',
                    backgroundColor: activeTab === tab ? '#af1daa' : 'transparent',
                    borderRadius: '9999px',
                    padding: '0.45rem 1.1rem',
                    fontWeight: '700',
                    boxShadow: activeTab === tab ? '0 4px 14px rgba(175, 29, 170, 0.4)' : 'none'
                  } : undefined}
                >
                  {tab === 'inicio' ? 'Inicio' : tab === 'eventos' ? 'Eventos' : tab === 'opentowork' ? 'Open to Work' : tab === 'contenido' ? 'Contenidos' : 'Miembros'}
                </a>
              ))}
            </nav>

            {/* HEADER CONTACT CTA (DESKTOP) */}
            <a 
              href="/unete"
              className="desktop-cta-btn"
              onClick={(e) => {
                if (isPlainLeftClick(e)) {
                  e.preventDefault();
                  setActiveTab('unete');
                  setSelectedArticle(null);
                  setViewingEventDetail(false);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }
              }}
              style={{ 
                fontSize: '0.85rem',
                fontWeight: '700',
                padding: '0.6rem 1.4rem',
                borderRadius: '9999px',
                background: 'linear-gradient(135deg, #af1daa 0%, #eb54ff 100%)',
                color: '#FFFFFF',
                border: 'none',
                boxShadow: '0 4px 14px rgba(175, 29, 170, 0.35)',
                cursor: 'pointer',
                transition: 'all 0.25s ease',
                textDecoration: 'none'
              }}
            >
              Únete a WIC
            </a>

            {/* TOGGLE HAMBURGUESA PARA DISPOSITIVOS MÓVILES */}
            <button 
              className="mobile-menu-toggle"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              style={{ color: activeTab === 'opentowork' ? '#FFFFFF' : (isScrolled ? '#1E1B4B' : '#FFFFFF') }}
              aria-label="Abrir menú de navegación"
            >
              {isMobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>

          {/* MENÚ DESPLEGABLE DRAWER PARA PANTALLAS MÓVILES */}
          {isMobileMenuOpen && (
            <div className={`mobile-drawer-menu ${activeTab === 'opentowork' ? 'dark-bg' : (isScrolled ? 'white-bg' : '')}`} style={activeTab === 'opentowork' ? { backgroundColor: '#07060A', borderBottom: '1px solid rgba(255,255,255,0.1)' } : undefined}>
              {(['inicio', 'eventos', 'opentowork', 'contenido', 'miembros'] as const).map((tab) => (
                <a
                  key={tab}
                  href={TAB_PATHS[tab]}
                  aria-current={activeTab === tab ? 'page' : undefined}
                  className={`nav-link ${activeTab === tab ? 'active' : ''} ${activeTab !== 'opentowork' && !isScrolled && activeTab !== 'unete' ? 'transparent-mode' : ''}`}
                  onClick={(e) => {
                    if (isPlainLeftClick(e)) {
                      e.preventDefault();
                      setActiveTab(tab);
                      setViewingEventDetail(false);
                      setSelectedArticle(null);
                      setIsMobileMenuOpen(false);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }
                  }}
                  style={activeTab === 'opentowork' ? {
                    color: activeTab === tab ? '#FFFFFF' : '#94A3B8',
                    backgroundColor: activeTab === tab ? '#af1daa' : 'transparent',
                    borderRadius: '9999px',
                    padding: '0.6rem 1.25rem',
                    fontWeight: '700'
                  } : undefined}
                >
                  {tab === 'inicio' ? 'Inicio' : tab === 'eventos' ? 'Eventos' : tab === 'opentowork' ? 'Open to Work' : tab === 'contenido' ? 'Contenidos' : 'Miembros'}
                </a>
              ))}
              <a 
                href="/unete"
                className="btn btn-fuchsia"
                onClick={(e) => {
                  if (isPlainLeftClick(e)) {
                    e.preventDefault();
                    setActiveTab('unete');
                    setViewingEventDetail(false);
                    setSelectedArticle(null);
                    setIsMobileMenuOpen(false);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }
                }}
                style={{ fontSize: '0.85rem', width: '100%', justifyContent: 'center', marginTop: '0.5rem', textDecoration: 'none' }}
              >
                Únete a WIC
              </a>
            </div>
          )}
        </header>
      )}

      {/* MAIN CONTENT REGION */}
      <main style={{ flex: 1 }}>

        {/* ---------------------------------------------------- */}
        {/* PÁGINA 1: INICIO                                     */}
        {/* ---------------------------------------------------- */}
        {activeTab === 'inicio' && (
          <div className="fade-in">
            
            {/* HERO CAROUSEL - PANTALLA COMPLETA */}
            <section style={{ position: 'relative', height: 'calc(100vh - 75px)', minHeight: '620px', overflow: 'hidden', backgroundColor: '#0A1128' }}>
              {/* Encabezado H1 único y semántico para indexación y accesibilidad */}
              <h1 
                style={{
                  position: 'absolute',
                  width: '1px',
                  height: '1px',
                  padding: 0,
                  margin: '-1px',
                  overflow: 'hidden',
                  clip: 'rect(0, 0, 0, 0)',
                  whiteSpace: 'nowrap',
                  border: 0
                }}
              >
                Women in Compliance Colombia | Red de Mujeres Líderes en Cumplimiento, Ética y Gobierno Corporativo
              </h1>

              {slides.map((slide, index) => {
                const actionPath = index === 1 ? '/miembros' : index === 2 ? '/eventos' : '/unete';
                return (
                  <div
                    key={index}
                    style={{
                      position: 'absolute',
                      inset: 0,
                      opacity: index === currentSlide ? 1 : 0,
                      transition: 'opacity 0.8s ease-in-out',
                      pointerEvents: index === currentSlide ? 'auto' : 'none'
                    }}
                  >
                    <img 
                      src={slide.image} 
                      alt={slide.titleText} 
                      fetchPriority={index === 0 ? 'high' : 'auto'}
                      loading={index === 0 ? 'eager' : 'lazy'}
                      decoding="async"
                      style={{ 
                        width: '100%', 
                        height: '100%', 
                        objectFit: 'cover',
                        filter: 'brightness(0.68)'
                      }} 
                    />
                    <div style={{
                      position: 'absolute',
                      inset: 0,
                      background: 'linear-gradient(to right, rgba(10,17,40,0.72) 0%, rgba(10,17,40,0.35) 60%, rgba(10,17,40,0.2) 100%), linear-gradient(to top, rgba(10,17,40,0.6) 0%, transparent 60%)'
                    }} />

                    <div style={{
                      position: 'absolute',
                      inset: 0,
                      maxWidth: '1280px',
                      margin: '0 auto',
                      padding: '0 2rem',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'center',
                      alignItems: 'center',
                      textAlign: 'center',
                      color: '#FFFFFF'
                    }}>
                      <span className="anim-fade-up anim-d1" style={{ 
                        backgroundColor: 'rgba(230, 175, 252, 0.18)', 
                        color: '#e6affc', 
                        border: '1px solid rgba(230, 175, 252, 0.4)',
                        backdropFilter: 'blur(6px)',
                        padding: '0.45rem 1.4rem', 
                        borderRadius: '9999px', 
                        fontSize: '0.78rem', 
                        fontWeight: '800', 
                        marginBottom: '1.25rem',
                        letterSpacing: '2px',
                        textTransform: 'uppercase',
                        display: 'inline-block',
                        boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
                      }}>
                        WIC COLOMBIA
                      </span>
                      <h2 className="anim-fade-up anim-d2" style={{ 
                        color: '#FFFFFF', 
                        fontSize: 'clamp(2.2rem, 3.8vw, 3.2rem)', 
                        lineHeight: '1.2', 
                        maxWidth: '1100px', 
                        width: '100%',
                        marginBottom: '1.25rem',
                        fontWeight: '700'
                      }}>
                        {slide.title}
                      </h2>
                      <p className="anim-fade-up anim-d3" style={{ 
                        fontSize: '1.2rem', 
                        color: '#F1F5F9', 
                        maxWidth: '700px', 
                        marginBottom: '2rem',
                        lineHeight: '1.6'
                      }}>
                        {slide.subtitle}
                      </p>
                      <div className="anim-fade-up anim-d4">
                        <a 
                          href={actionPath}
                          className="btn"
                          onClick={(e) => {
                            e.preventDefault();
                            slide.action();
                          }}
                          style={{ 
                            fontSize: '1rem', 
                            padding: '0.85rem 2.5rem', 
                            background: 'linear-gradient(135deg, #af1daa 0%, #eb54ff 100%)',
                            color: '#FFFFFF',
                            border: 'none',
                            boxShadow: '0 8px 25px rgba(175, 29, 170, 0.4)',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            borderRadius: '9999px',
                            fontWeight: '700',
                            textDecoration: 'none',
                            cursor: 'pointer'
                          }}
                        >
                          {slide.btnText} <ChevronRight size={18} />
                        </a>
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* Slider controls */}
              <button 
                className="hero-carousel-arrow"
                onClick={() => setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1))}
                aria-label="Diapositiva anterior"
                style={{
                  position: 'absolute',
                  left: '1.5rem',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'rgba(255,255,255,0.2)',
                  color: '#FFF',
                  border: 'none',
                  borderRadius: '50% !important',
                  width: '45px',
                  height: '45px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  backdropFilter: 'blur(4px)'
                }}
              >
                <ChevronLeft size={24} />
              </button>
              <button 
                className="hero-carousel-arrow"
                onClick={() => setCurrentSlide((prev) => (prev + 1) % slides.length)}
                aria-label="Siguiente diapositiva"
                style={{
                  position: 'absolute',
                  right: '1.5rem',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'rgba(255,255,255,0.2)',
                  color: '#FFF',
                  border: 'none',
                  borderRadius: '50% !important',
                  width: '45px',
                  height: '45px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  backdropFilter: 'blur(4px)'
                }}
              >
                <ChevronRight size={24} />
              </button>
            </section>

            {/* SECCIÓN ¿QUIÉNES SOMOS? (SEGÚN MAQUETA OFICIAL 01-INICIO.SVG) */}
            <section style={{ backgroundColor: '#f4f4f4', padding: '5rem 1.5rem', borderBottom: '1px solid #E2E8F0', textAlign: 'center' }}>
              <div className="reveal" style={{ maxWidth: '850px', margin: '0 auto' }}>
                <h2 style={{ 
                  color: '#af1daa', 
                  fontSize: '2.5rem', 
                  fontFamily: 'sans-serif', 
                  fontWeight: '800', 
                  marginBottom: '1.5rem' 
                }}>
                  ¿Quiénes somos?
                </h2>
                <p style={{ color: '#475569', fontSize: '1.15rem', lineHeight: '1.8', marginBottom: '2.25rem' }}>
                  Somos la institución privada líder que promueve y difunde la asesoría, capacitaciones y el estudio de las mejores prácticas del Compliance Empresarial como medio eficiente para la prevención de riesgos al interior de las empresas de LATAM. Contamos con más de +100 miembros asociados y los mejores expertos en Capacitaciones Inhouse en temas de Compliance.
                </p>
                <div>
                  <button 
                    className="btn btn-fuchsia"
                    onClick={() => {
                      setActiveTab('miembros');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    style={{ backgroundColor: '#af1daa', padding: '0.85rem 2.5rem', fontSize: '1rem' }}
                  >
                    Miembros
                  </button>
                </div>
              </div>
            </section>

            {/* SECCIÓN MISIÓN Y VISIÓN (FONDO FUCSIA COMPLETO Y LETRA BLANCA - SEGÚN INSTRUCCIÓN) */}
            <section style={{ backgroundColor: '#af1daa', color: '#FFFFFF', padding: '5rem 1.5rem' }}>
              <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
                <div className="reveal" style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
                  <h2 style={{ color: '#FFFFFF', fontSize: '2.3rem', marginBottom: '1rem' }}>
                    Nuestra Misión & Visión
                  </h2>
                  <p style={{ fontSize: '1.1rem', color: '#f4f4f4', maxWidth: '750px', margin: '0 auto' }}>
                    Construyendo la red intersectorial de mujeres líderes en integridad, ética corporativa y cumplimiento normativo en Colombia.
                  </p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: '2.5rem' }}>
                  
                  {/* MISIÓN */}
                  <div className="reveal-left card-hover" style={{ 
                    backgroundColor: 'rgba(255, 255, 255, 0.12)', 
                    padding: '2.5rem', 
                    borderRadius: '1.5rem', 
                    backdropFilter: 'blur(8px)',
                    border: '1px solid rgba(255, 255, 255, 0.2)'
                  }}>
                    <div style={{ 
                      backgroundColor: '#FFFFFF', 
                      color: '#af1daa', 
                      width: '56px', 
                      height: '56px', 
                      borderRadius: '50%', 
                      display: 'flex', 
                      alignItems: 'center', 
                      justifyContent: 'center',
                      marginBottom: '1.5rem'
                    }}>
                      <ShieldCheck size={30} />
                    </div>
                    <h3 style={{ color: '#FFFFFF', fontSize: '1.5rem', marginBottom: '1rem' }}>Misión</h3>
                    <p style={{ color: '#FFFFFF', fontSize: '1rem', lineHeight: '1.7', opacity: 0.95 }}>
                      Consolidar una red estratégica de apoyo mutuo para mujeres en roles de liderazgo y cumplimiento en el sector público, privado, financiero y gremial. Fomentamos la capacitación continua, el buen gobierno corporativo y la cultura de integridad en todas las organizaciones del país.
                    </p>
                  </div>

                  {/* VISIÓN */}
                  <div className="reveal-right card-hover" style={{ 
                    backgroundColor: 'rgba(255, 255, 255, 0.12)', 
                    padding: '2.5rem', 
                    borderRadius: '1.5rem', 
                    backdropFilter: 'blur(8px)',
                    border: '1px solid rgba(255, 255, 255, 0.2)'
                  }}>
                    <div style={{ 
                      backgroundColor: '#FFFFFF', 
                      color: '#af1daa', 
                      width: '56px', 
                      height: '56px', 
                      borderRadius: '50%', 
                      display: 'flex', 
                      alignItems: 'center', 
                      justifyContent: 'center',
                      marginBottom: '1.5rem'
                    }}>
                      <UserCheck size={30} />
                    </div>
                    <h3 style={{ color: '#FFFFFF', fontSize: '1.5rem', marginBottom: '1rem' }}>Visión</h3>
                    <p style={{ color: '#FFFFFF', fontSize: '1rem', lineHeight: '1.7', opacity: 0.95 }}>
                      Ser el referente nacional e internacional de liderazgo femenino en Compliance para el año 2028, impulsando la equidad de género en altas gerencias y juntas directivas, y posicionando la ética y el cumplimiento como pilares del desarrollo empresarial colombiano.
                    </p>
                  </div>

                </div>
              </div>
            </section>

            {/* SECCIÓN PILARES (ICONOS MÁS GRANDES SEGÚN INSTRUCCIÓN) */}
            <section style={{ padding: '5rem 1.5rem', backgroundColor: '#FFFFFF' }}>
              <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
                <div className="reveal" style={{ textAlign: 'center', marginBottom: '4rem' }}>
                  <span style={{ color: '#af1daa', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '1px', fontSize: '0.85rem' }}>
                    NUESTROS EJES ESTRATÉGICOS
                  </span>
                  <h2 style={{ fontSize: '2.2rem', marginTop: '0.5rem' }}>Pilares Fundamentales</h2>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '2rem' }}>
                  
                  {/* PILAR 1 */}
                  <div className="reveal-scale delay-1 card-hover" style={{ 
                    padding: '2.5rem 2rem', 
                    borderRadius: '1.25rem', 
                    backgroundColor: '#F8FAFC', 
                    border: '1px solid #E2E8F0',
                    textAlign: 'center'
                  }}>
                    <div style={{ 
                      width: '80px', 
                      height: '80px', 
                      borderRadius: '50%', 
                      backgroundColor: '#f4f4f4', 
                      color: '#af1daa', 
                      display: 'flex', 
                      alignItems: 'center', 
                      justifyContent: 'center', 
                      margin: '0 auto 1.5rem auto' 
                    }}>
                      <Users size={40} />
                    </div>
                    <h3 style={{ fontSize: '1.25rem', marginBottom: '0.75rem' }}>Networking Estratégico</h3>
                    <p style={{ color: '#64748B', fontSize: '0.95rem' }}>
                      Conexiones de alto nivel entre ejecutivas, oficiales de cumplimiento y socias de firmas líderes.
                    </p>
                  </div>

                  {/* PILAR 2 */}
                  <div className="reveal-scale delay-2 card-hover" style={{ 
                    padding: '2.5rem 2rem', 
                    borderRadius: '1.25rem', 
                    backgroundColor: '#F8FAFC', 
                    border: '1px solid #E2E8F0',
                    textAlign: 'center'
                  }}>
                    <div style={{ 
                      width: '80px', 
                      height: '80px', 
                      borderRadius: '50%', 
                      backgroundColor: '#f4f4f4', 
                      color: '#af1daa', 
                      display: 'flex', 
                      alignItems: 'center', 
                      justifyContent: 'center', 
                      margin: '0 auto 1.5rem auto' 
                    }}>
                      <BookOpen size={40} />
                    </div>
                    <h3 style={{ fontSize: '1.25rem', marginBottom: '0.75rem' }}>Capacitación & Conocimiento</h3>
                    <p style={{ color: '#64748B', fontSize: '0.95rem' }}>
                      Seminarios, mesas técnicas de trabajo e intercambio de mejores prácticas de cumplimiento.
                    </p>
                  </div>

                  {/* PILAR 3 */}
                  <div className="reveal-scale delay-3 card-hover" style={{ 
                    padding: '2.5rem 2rem', 
                    borderRadius: '1.25rem', 
                    backgroundColor: '#F8FAFC', 
                    border: '1px solid #E2E8F0',
                    textAlign: 'center'
                  }}>
                    <div style={{ 
                      width: '80px', 
                      height: '80px', 
                      borderRadius: '50%', 
                      backgroundColor: '#f4f4f4', 
                      color: '#af1daa', 
                      display: 'flex', 
                      alignItems: 'center', 
                      justifyContent: 'center', 
                      margin: '0 auto 1.5rem auto' 
                    }}>
                      <Award size={40} />
                    </div>
                    <h3 style={{ fontSize: '1.25rem', marginBottom: '0.75rem' }}>Liderazgo Femenino</h3>
                    <p style={{ color: '#64748B', fontSize: '0.95rem' }}>
                      Empoderamiento e impulso a la presencia de mujeres en Juntas Directivas y Comités de Ética.
                    </p>
                  </div>

                  {/* PILAR 4 */}
                  <div className="reveal-scale delay-4 card-hover" style={{ 
                    padding: '2.5rem 2rem', 
                    borderRadius: '1.25rem', 
                    backgroundColor: '#F8FAFC', 
                    border: '1px solid #E2E8F0',
                    textAlign: 'center'
                  }}>
                    <div style={{ 
                      width: '80px', 
                      height: '80px', 
                      borderRadius: '50%', 
                      backgroundColor: '#f4f4f4', 
                      color: '#af1daa', 
                      display: 'flex', 
                      alignItems: 'center', 
                      justifyContent: 'center', 
                      margin: '0 auto 1.5rem auto' 
                    }}>
                      <ShieldCheck size={40} />
                    </div>
                    <h3 style={{ fontSize: '1.25rem', marginBottom: '0.75rem' }}>Integridad Empresarial</h3>
                    <p style={{ color: '#64748B', fontSize: '0.95rem' }}>
                      Promoción del anti-soborno, SAGRILAFT, régimen libre de competencia y gobierno corporativo.
                    </p>
                  </div>

                </div>
              </div>
            </section>

            {/* SECCIÓN NOTICIAS Y EVENTOS DESTACADOS (SEGÚN INSTRUCCIÓN DEL DOCX: Foto 04 + Texto + Botón) */}
            <section style={{ padding: '5rem 1.5rem', backgroundColor: '#F8FAFC', borderTop: '1px solid #E2E8F0' }}>
              <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: '3rem', alignItems: 'center' }}>
                  
                  {/* TEXTO + BOTÓN */}
                  <div className="reveal-left">
                    <span style={{ backgroundColor: '#f4f4f4', color: '#af1daa', border: '1px solid #e6affc', padding: '0.35rem 1rem', borderRadius: '9999px', fontWeight: '800', fontSize: '0.78rem', letterSpacing: '1px' }}>
                      EVENTO DESTACADO
                    </span>
                    <h2 style={{ fontSize: '2.2rem', marginTop: '1rem', marginBottom: '1.25rem', lineHeight: '1.3' }}>
                      Así vivimos nuestro 1° Desayuno: Conexión y liderazgo en Compliance
                    </h2>
                    <p style={{ color: '#475569', fontSize: '1.05rem', lineHeight: '1.7', marginBottom: '2rem' }}>
                      Espacios exclusivos donde la alta dirección y la integridad corporativa se encuentran. Así fue nuestro primer encuentro de Mujeres en Compliance en el Metropolitan Club, una mañana diseñada para potenciar el apoyo mutuo, el networking estratégico y el intercambio de conocimiento especializado entre líderes que transforman el sector.
                    </p>
                    <button 
                      className="btn btn-fuchsia"
                      onClick={() => {
                        setActiveTab('eventos');
                        openEventDetail('desayuno-1');
                      }}
                    >
                      Ver Reseña Completa <ArrowRight size={18} />
                    </button>
                  </div>

                  {/* FOTO AL FRENTE (FOTO 04) */}
                  <div className="reveal-right">
                    <img 
                      src="/Fotos/Imagen para Inicio - Eventos 04.webp" 
                      alt="1° Desayuno Mujeres en Compliance Colombia" 
                      loading="lazy"
                      decoding="async"
                      style={{
                        width: '100%',
                        borderRadius: '1.5rem',
                        boxShadow: '0 20px 40px rgba(0,0,0,0.12)',
                        maxHeight: '420px',
                        objectFit: 'cover',
                        backgroundColor: '#CBD5E1'
                      }}
                      onError={(e) => { (e.target as HTMLImageElement).style.backgroundColor='#CBD5E1'; }}
                    />
                  </div>

                </div>
              </div>
            </section>

          </div>
        )}

        {/* ---------------------------------------------------- */}
        {/* PÁGINA 2: EVENTOS (REDISENADA SEGÚN MAQUETA SEGUNDA IMAGEN) */}
        {/* ---------------------------------------------------- */}
        {activeTab === 'eventos' && (
          <div className="fade-in">
            
            {/* 1. HERO SLIDER HEADER EVENTOS (CENTRADO SEGÚN SEGUNDA IMAGEN) */}
            <section style={{ 
              position: 'relative', 
              height: 'calc(100vh - 75px)', 
              minHeight: '520px',
              backgroundColor: '#0A1128', 
              overflow: 'hidden',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <img 
                src={(() => {
                  const slidesForHeader = viewingEventDetail && currentEvent?.photos?.length
                    ? currentEvent.photos
                    : eventSlides;
                  return slidesForHeader[eventSlide % slidesForHeader.length];
                })()}
                alt={viewingEventDetail ? `Fondo ${currentEvent.title}` : 'Fondo Eventos WIC'} 
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  filter: 'brightness(0.35)',
                  transition: 'all 0.8s ease'
                }}
              />
              
              <div style={{
                position: 'relative',
                zIndex: 10,
                maxWidth: '900px',
                width: '100%',
                margin: '0 auto',
                padding: '0 2rem', 
                color: '#FFFFFF',
                textAlign: 'center',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center'
              }}>
                <span className="anim-fade-up anim-d1" style={{ 
                  backgroundColor: 'rgba(230, 175, 252, 0.18)', 
                  color: '#e6affc', 
                  border: '1px solid rgba(230, 175, 252, 0.4)',
                  backdropFilter: 'blur(6px)',
                  padding: '0.45rem 1.4rem', 
                  borderRadius: '9999px', 
                  fontSize: '0.78rem', 
                  fontWeight: '800', 
                  marginBottom: '1.25rem',
                  letterSpacing: '2px',
                  textTransform: 'uppercase',
                  display: 'inline-block',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
                }}>
                  AGENDA 2026
                </span>
                <h1 className="anim-fade-up anim-d2" style={{ color: '#FFFFFF', fontSize: 'clamp(2.2rem, 3.8vw, 3.4rem)', fontFamily: 'sans-serif', fontWeight: '800', textTransform: 'none', letterSpacing: 'normal', marginBottom: '1.25rem', maxWidth: '1100px', width: '100%', lineHeight: '1.15' }}>
                  Experiencias de networking<br />y alta dirección
                </h1>
                <p className="anim-fade-up anim-d3" style={{ color: '#F1F5F9', fontSize: '1.2rem', maxWidth: '780px', lineHeight: '1.7', margin: '0 auto' }}>
                  Espacios exclusivos diseñados para conectar, generar alianzas estratégicas y hacer negocios. Menos teoría, más relaciones de valor.
                </p>
              </div>
            </section>

            <div style={{ backgroundColor: '#f4f4f4', padding: '4rem 1.5rem' }}>
              <div style={{ maxWidth: '1280px', margin: '0 auto' }}>

                {/* SI ESTAMOS EN LA VISTA DE DETALLE DEL PRIMER DESAYUNO */}
                {viewingEventDetail ? (
                  <div style={{ margin: '0 -1.5rem', backgroundColor: '#f4f4f4' }}>

                    {/* ── HERO MORADO SPLIT (MAQUETA) ── */}
                    {/* ── HERO CON FOTO DE FONDO 100% COMPLETA Y GRADIENTE CORPORATIVO ── */}
                    <div className="event-hero-banner" style={{
                      position: 'relative',
                      overflow: 'hidden',
                      minHeight: '460px',
                      boxShadow: '0 20px 40px rgba(175, 29, 170, 0.18)',
                      backgroundColor: '#0A1128'
                    }}>
                      {/* 1. Foto a pantalla completa 100% de la tarjeta */}
                      <div style={{ 
                        position: 'absolute', 
                        inset: 0, 
                        zIndex: 1 
                      }}>
                        <img
                          src={currentEvent.heroImage}
                          alt={`${currentEvent.title} - ${currentEvent.seoKeywords || 'Women in Compliance Colombia'}`}
                          title={currentEvent.title}
                          style={{ 
                            width: '100%', 
                            height: '100%', 
                            objectFit: 'cover', 
                            objectPosition: 'center 35%' 
                          }}
                          onError={(e) => { (e.target as HTMLImageElement).style.display='none'; }}
                        />
                        {/* 2. Gradiente morado corporativo superpuesto a lo largo de toda la foto */}
                        <div style={{ 
                          position: 'absolute', 
                          inset: 0, 
                          background: 'linear-gradient(90deg, rgba(10, 17, 40, 0.96) 0%, rgba(175, 29, 170, 0.90) 38%, rgba(235, 84, 255, 0.55) 70%, rgba(10, 17, 40, 0.25) 100%), linear-gradient(180deg, transparent 50%, rgba(10, 17, 40, 0.7) 100%)' 
                        }} />
                      </div>

                      {/* 3. Columna izquierda de información sobre la foto completa */}
                      <div style={{ 
                        position: 'relative', 
                        zIndex: 2, 
                        padding: '3.5rem 4rem', 
                        maxWidth: '680px', 
                        display: 'flex', 
                        flexDirection: 'column', 
                        justifyContent: 'center', 
                        color: '#FFFFFF',
                        minHeight: '460px'
                      }}>
                         <button
                          className="anim-fade-up anim-d1"
                          onClick={() => setViewingEventDetail(false)}
                          style={{ background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.3)', color: '#FFF', fontWeight: '600', display: 'inline-flex', alignItems: 'center', gap: '0.4rem', marginBottom: '2rem', fontSize: '0.85rem', cursor: 'pointer', borderRadius: '9999px', padding: '0.4rem 1rem', width: 'fit-content' }}
                        >
                          <ArrowLeft size={16} /> Volver a eventos
                        </button>

                        <span className="anim-fade-up anim-d2" style={{ backgroundColor: 'rgba(255,255,255,0.2)', color: '#FFF', padding: '0.3rem 0.9rem', fontSize: '0.7rem', fontWeight: '700', letterSpacing: '2px', textTransform: 'uppercase', borderRadius: '9999px', width: 'fit-content', marginBottom: '1rem', display: 'inline-block' }}>
                          {currentEvent.badge}
                        </span>

                        <h1 className="anim-fade-up anim-d3" style={{ fontSize: '3.8rem', fontWeight: '900', color: '#FFFFFF', lineHeight: '1.0', marginBottom: '0.75rem', letterSpacing: '-1px' }}>
                          {currentEvent.title}
                        </h1>
                        <p className="anim-fade-up anim-d3" style={{ color: 'rgba(255,255,255,0.85)', fontSize: '1rem', marginBottom: '0.6rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                          <MapPin size={15} /> {currentEvent.location} • {currentEvent.dateStr}
                        </p>
                        <p className="anim-fade-up anim-d4" style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.95rem', marginBottom: '2.5rem', lineHeight: '1.5' }}>
                          {currentEvent.subtitle}
                        </p>

                        {/* Cajas del countdown O Estado de Evento Concluido */}
                        {!currentEvent.isPast ? (
                          <div className="anim-fade-up anim-d5 hero-countdown-wrapper" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                            {[
                              [String(countdown.days).padStart(2,'0'), 'DÍAS'],
                              [String(countdown.hours).padStart(2,'0'), 'HRS'],
                              [String(countdown.minutes).padStart(2,'0'), 'MIN'],
                              [String(countdown.seconds).padStart(2,'0'), 'SEG']
                            ].map(([n,l]) => (
                              <div key={l} className="hero-countdown-box" style={{ backgroundColor: 'rgba(0,0,0,0.35)', backdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,0.25)', padding: '0.65rem 0.85rem', borderRadius: '12px', textAlign: 'center', minWidth: '55px', flex: '1 1 55px', maxWidth: '85px' }}>
                                <span style={{ fontSize: 'clamp(1.2rem, 3.5vw, 1.85rem)', fontWeight: '900', display: 'block', lineHeight: 1 }}>{n}</span>
                                <span style={{ fontSize: '0.58rem', opacity: 0.75, letterSpacing: '1px', marginTop: '0.2rem', display: 'block' }}>{l}</span>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <div className="anim-fade-up anim-d5" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center' }}>
                            <div style={{ backgroundColor: 'rgba(255,255,255,0.18)', backdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,0.3)', padding: '0.65rem 1.25rem', borderRadius: '9999px', color: '#FFF', fontSize: '0.85rem', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                              <CheckCircle2 size={18} style={{ color: '#4ADE80' }} /> Evento Concluido con Éxito
                            </div>
                            {currentEvent.attendeesCount && (
                              <div style={{ backgroundColor: 'rgba(255,255,255,0.18)', backdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,0.3)', padding: '0.65rem 1.25rem', borderRadius: '9999px', color: '#FFF', fontSize: '0.85rem', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <Users size={18} style={{ color: '#F472B6' }} /> {currentEvent.attendeesCount}
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* ── CUERPO PRINCIPAL ── */}
                    <div className="events-detail-container" style={{ maxWidth: '1200px', margin: '0 auto', padding: currentEvent.isPast ? '3.5rem 1.5rem 1.5rem' : '4.5rem 2rem 3rem', boxSizing: 'border-box' }}>

                      {/* ── GALERÍA DE FOTOS INTERACTIVA + PANEL INSCRIPCIÓN / RESUMEN ── */}
                      <div className="events-detail-grid">
                        
                        {/* Izquierda: descripción + carrusel interactivo en movimiento */}
                        <div className="reveal-left">
                          <div style={{ marginBottom: '1.75rem' }}>
                            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', backgroundColor: '#f4f4f4', border: '1px solid #e6affc', color: '#af1daa', padding: '0.35rem 0.85rem', borderRadius: '9999px', fontSize: '0.75rem', fontWeight: '800', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '0.75rem' }}>
                              <Sparkles size={14} /> {currentEvent.isPast ? 'Memorias del Evento' : 'Presentación'}
                            </div>
                            <h3 style={{ color: '#1E1B4B', fontSize: '1.45rem', fontWeight: '800', marginBottom: '0.85rem' }}>
                              {currentEvent.isPast ? 'Sobre este Encuentro Exclusivo' : 'Descripción del Evento'}
                            </h3>
                            {currentEvent.description.map((descParagraph, idx) => (
                              <p key={idx} style={{ color: '#475569', fontSize: '1.02rem', lineHeight: '1.85', marginBottom: '1rem' }}>
                                {descParagraph}
                              </p>
                            ))}
                          </div>

                          {/* Carrusel superior: muestra únicamente las primeras 5 fotografías destacadas */}
                          <EventPhotosCarousel 
                            photos={currentEvent.photos.slice(0, 5)} 
                            photoAlts={currentEvent.photoAlts?.slice(0, 5)}
                            seoContext={currentEvent.seoKeywords}
                            badgeLabel={currentEvent.photos.length > 5 ? '5 Fotos Destacadas' : undefined}
                            eventTitle={currentEvent.title} 
                            isPast={currentEvent.isPast} 
                          />
                        </div>

                        {/* Derecha: Panel Lateral (Inscripción O Resumen de Evento Realizado) */}
                        {!currentEvent.isPast ? (
                          <div className="reveal-right events-detail-panel" style={{ backgroundColor: '#FFFFFF', borderRadius: '16px', border: '1px solid #e6affc', boxShadow: '0 8px 32px rgba(175, 29, 170,0.10)', padding: '2rem', position: 'sticky', top: '100px', boxSizing: 'border-box', maxWidth: '100%' }}>
                            <h4 style={{ color: '#1E1B4B', fontSize: '1.1rem', fontWeight: '800', marginBottom: '0.4rem' }}>
                              Inscripción al Evento
                            </h4>
                            <p style={{ color: '#64748B', fontSize: '0.85rem', marginBottom: '1.5rem' }}>
                              Completa tus datos para reservar tu cupo
                            </p>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.5rem' }}>
                              <input
                                type="text"
                                placeholder="Nombre completo"
                                style={{ width: '100%', padding: '0.75rem 1rem', border: '1px solid #E2E8F0', borderRadius: '8px', fontSize: '0.9rem', outline: 'none', color: '#334155' }}
                              />
                              <input
                                type="email"
                                placeholder="Correo electrónico"
                                style={{ width: '100%', padding: '0.75rem 1rem', border: '1px solid #E2E8F0', borderRadius: '8px', fontSize: '0.9rem', outline: 'none', color: '#334155' }}
                              />
                              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                <label style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.85rem', color: '#475569', cursor: 'pointer' }}>
                                  <input type="radio" name="modalidad" defaultChecked style={{ accentColor: '#af1daa' }} />
                                  Presencial - Bogotá
                                </label>
                                <label style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.85rem', color: '#475569', cursor: 'pointer' }}>
                                  <input type="radio" name="modalidad" style={{ accentColor: '#af1daa' }} />
                                  Virtual (Transmisión en Vivo)
                                </label>
                              </div>
                            </div>

                            <button
                              onClick={() => showAdminToast('¡Inscripción enviada!', 'Recibirás confirmación a tu correo electrónico.', 'success')}
                              style={{ width: '100%', background: 'linear-gradient(90deg, #af1daa, #eb54ff)', color: '#FFFFFF', border: 'none', padding: '0.9rem', fontWeight: '800', borderRadius: '8px', fontSize: '0.95rem', cursor: 'pointer', marginBottom: '1rem', letterSpacing: '0.5px' }}
                            >
                              INSCRIBIRSE AL EVENTO
                            </button>
                            <span style={{ display: 'block', textAlign: 'center', color: '#af1daa', fontSize: '0.8rem', fontWeight: '600', cursor: 'pointer', textDecoration: 'underline' }}>
                              Descargar documento informativo
                            </span>

                            <div style={{ borderTop: '1px solid #f4f4f4', marginTop: '1.5rem', paddingTop: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: '#475569', fontSize: '0.85rem' }}>
                                <Calendar size={16} style={{ color: '#af1daa', flexShrink: 0 }} />
                                <span><strong style={{ color: '#1E1B4B' }}>{currentEvent.dateStr}</strong></span>
                              </div>
                              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: '#475569', fontSize: '0.85rem' }}>
                                <MapPin size={16} style={{ color: '#af1daa', flexShrink: 0 }} />
                                <span><strong style={{ color: '#1E1B4B' }}>{currentEvent.location}</strong></span>
                              </div>
                            </div>
                          </div>
                        ) : (
                          <div className="reveal-right events-detail-panel" style={{ backgroundColor: '#FFFFFF', borderRadius: '16px', border: '1px solid #e6affc', boxShadow: '0 8px 32px rgba(175, 29, 170,0.10)', padding: '2rem', position: 'sticky', top: '100px', boxSizing: 'border-box', maxWidth: '100%' }}>
                            <div style={{ backgroundColor: '#f4f4f4', color: '#af1daa', padding: '0.35rem 0.85rem', borderRadius: '9999px', fontWeight: '800', fontSize: '0.7rem', width: 'fit-content', marginBottom: '1rem', letterSpacing: '1px', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                              <CheckCircle2 size={14} /> EVENTO FINALIZADO
                            </div>
                            <h4 style={{ color: '#1E1B4B', fontSize: '1.15rem', fontWeight: '800', marginBottom: '0.4rem' }}>
                              Resumen & Memorias
                            </h4>
                            <p style={{ color: '#64748B', fontSize: '0.85rem', marginBottom: '1.5rem', lineHeight: '1.6' }}>
                              Las inscripciones para este evento han concluido. Puedes consultar la galería oficial y descargar las memorias en PDF.
                            </p>

                            <div style={{ backgroundColor: '#f4f4f4', border: '1px solid #e6affc', borderRadius: '12px', padding: '1rem', marginBottom: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem' }}>
                                <span style={{ color: '#64748B' }}>Estado:</span>
                                <strong style={{ color: '#16A34A' }}>Concluido</strong>
                              </div>
                              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem' }}>
                                <span style={{ color: '#64748B' }}>Fecha realizada:</span>
                                <strong style={{ color: '#1E1B4B' }}>{currentEvent.dateStr}</strong>
                              </div>
                              {currentEvent.attendeesCount && (
                                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem' }}>
                                  <span style={{ color: '#64748B' }}>Asistencia:</span>
                                  <strong style={{ color: '#af1daa' }}>{currentEvent.attendeesCount}</strong>
                                </div>
                              )}
                            </div>

                            <button
                              onClick={() => showAdminToast('Descargando memorias', 'Preparando memorias técnicas del evento en PDF...', 'success')}
                              className="events-download-btn"
                              style={{ width: '100%', maxWidth: '100%', background: 'linear-gradient(90deg, #af1daa, #eb54ff)', color: '#FFFFFF', border: 'none', padding: '0.85rem 0.65rem', fontWeight: '800', borderRadius: '8px', fontSize: '0.88rem', cursor: 'pointer', marginBottom: '1rem', letterSpacing: '0.5px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.4rem', whiteSpace: 'normal', wordBreak: 'break-word', boxSizing: 'border-box' }}
                            >
                              <Download size={17} style={{ flexShrink: 0 }} /> <span>DESCARGAR MEMORIAS (PDF)</span>
                            </button>

                            <div style={{ borderTop: '1px solid #e6affc', paddingTop: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: '#475569', fontSize: '0.85rem' }}>
                                <Calendar size={16} style={{ color: '#af1daa', flexShrink: 0 }} />
                                <span><strong style={{ color: '#1E1B4B' }}>{currentEvent.dateStr}</strong></span>
                              </div>
                              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: '#475569', fontSize: '0.85rem' }}>
                                <MapPin size={16} style={{ color: '#af1daa', flexShrink: 0 }} />
                                <span><strong style={{ color: '#1E1B4B' }}>{currentEvent.location}</strong></span>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* ── AGENDA DEL EVENTO DEDICADA ── */}
                      <div style={{ padding: '3rem 0', marginBottom: '4rem' }}>
                        <div className="reveal" style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
                          <h2 style={{ fontSize: '2rem', fontWeight: '800', color: '#1E1B4B' }}>Agenda del Evento</h2>
                          <p style={{ color: '#64748B', fontSize: '0.9rem', marginTop: '0.25rem' }}>Programa técnico de conferencias y talleres</p>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                          {currentEvent.agenda.map((item, i) => (
                            <div key={i} className={`reveal delay-${i + 1} card-hover events-agenda-card`}>
                              <div className="agenda-time-pill">
                                <Calendar size={13} style={{ marginRight: '6px', flexShrink: 0 }} />
                                <span>{item.time}</span>
                              </div>
                              <div className="agenda-body">
                                <p className="agenda-title">{item.title}</p>
                                <p className="agenda-desc">{item.desc}</p>
                              </div>
                              <div className="agenda-sala-pill">
                                <MapPin size={12} style={{ color: '#af1daa', flexShrink: 0 }} />
                                <span>{item.sala}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* ── EXPOSITORES DEDICADOS ── */}
                      <div style={{ marginBottom: currentEvent.isPast ? '2rem' : '4.5rem' }}>
                        <div className="reveal" style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
                          <span style={{ color: '#af1daa', fontSize: '0.72rem', fontWeight: '700', letterSpacing: '2px', textTransform: 'uppercase' }}>PANELISTAS INVITADOS</span>
                          <h2 style={{ fontSize: '2rem', fontWeight: '800', color: '#1E1B4B', marginTop: '0.4rem' }}>EXPOSITORES</h2>
                        </div>
                        <div className="events-speakers-grid">
                          {currentEvent.speakers.map((m, i) => (
                            <div key={i} className={`reveal-scale delay-${i + 1} card-hover`} style={{ backgroundColor: '#FFFFFF', borderRadius: '20px', border: '1px solid #e6affc', textAlign: 'center', padding: '1.5rem 1rem', boxShadow: '0 4px 16px rgba(175,29,170,0.06)', overflow: 'hidden' }}>
                              <div style={{ position: 'relative', display: 'inline-block', marginBottom: '1rem' }}>
                                <img src={m.photo} alt={m.name} style={{ width: '100px', height: '100px', borderRadius: '50%', objectFit: 'cover', objectPosition: 'top center', border: '3px solid #e6affc', backgroundColor: '#CBD5E1', display: 'block' }} onError={(e) => { const t = e.target as HTMLImageElement; t.onerror = null; t.src = AVATAR_FALLBACK; }} />
                                <span style={{ position: 'absolute', top: 0, right: 0, backgroundColor: '#af1daa', color: '#FFF', fontSize: '0.55rem', fontWeight: '700', padding: '0.2rem 0.4rem', borderRadius: '4px' }}>WIC</span>
                              </div>
                              <h4 style={{ fontSize: '0.95rem', color: '#1E1B4B', fontWeight: '800', marginBottom: '0.3rem', lineHeight: '1.25' }}>{m.name}</h4>
                              <span style={{ color: '#af1daa', fontSize: '0.72rem', fontWeight: '600', display: 'block' }}>{m.role}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                    </div>

                    {/* ── GALERÍA DE FOTOS AUMENTADA DEL EVENTO CULMINADO (ANTES DEL FOOTER) ── */}
                    {currentEvent.isPast && (
                      <div className="reveal event-gallery-section" style={{ backgroundColor: '#f4f4f4', padding: '2.5rem 1.5rem', marginBottom: '2.5rem', border: '1px solid #e6affc' }}>
                        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
                          <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
                            <span style={{ color: '#af1daa', fontSize: '0.75rem', fontWeight: '800', letterSpacing: '2px', textTransform: 'uppercase' }}>
                              GALERÍA OFICIAL DE FOTOGRAFÍAS
                            </span>
                            <h2 style={{ fontSize: '2.2rem', fontWeight: '800', color: '#1E1B4B', marginTop: '0.4rem', marginBottom: '0.5rem' }}>
                              Memorias Fotográficas del Evento Culminado
                            </h2>
                            <p style={{ color: '#64748B', fontSize: '0.95rem', maxWidth: '650px', margin: '0 auto' }}>
                              Registro ampliado de momentos destacados, paneles técnicos y espacios de networking de esta edición.
                            </p>
                          </div>

                          <EventPhotosCarousel 
                            photos={currentEvent.photos} 
                            photoAlts={currentEvent.photoAlts}
                            seoContext={currentEvent.seoKeywords}
                            eventTitle={currentEvent.title} 
                            isPast={currentEvent.isPast}
                            hideHeader={true}
                          />
                        </div>
                      </div>
                    )}

                    {/* ── COUNTDOWN REAL OSCURO (FULL WIDTH) - SOLO PARA EVENTOS FUTUROS ── */}
                    {!currentEvent.isPast && (
                      <div className="reveal event-countdown-banner" style={{ backgroundColor: '#0A1128', padding: '4rem 1.5rem', textAlign: 'center', color: '#FFFFFF', margin: '0 0 0 0', boxSizing: 'border-box' }}>
                        <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.8rem', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '0.75rem' }}>NO TE QUEDES SIN TU CUPO</p>
                        <h2 style={{ fontSize: 'clamp(1.5rem, 4vw, 2rem)', fontWeight: '800', marginBottom: '2.5rem', color: '#FFFFFF' }}>El Evento comienza en:</h2>
                        <div className="future-countdown-container" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '2.5rem' }}>
                          {([
                            [String(countdown.days).padStart(2,'0'), 'DÍAS'],
                            [String(countdown.hours).padStart(2,'0'), 'HRS'],
                            [String(countdown.minutes).padStart(2,'0'), 'MIN'],
                            [String(countdown.seconds).padStart(2,'0'), 'SEG'],
                          ] as [string,string][]).map(([n,l], i) => (
                            <div key={l} className="future-countdown-item" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                              <div className="future-countdown-box" style={{ textAlign: 'center', minWidth: '55px', padding: '0.5rem 0.75rem', backgroundColor: 'rgba(255,255,255,0.04)', borderRadius: '12px' }}>
                                <span className="future-countdown-number" style={{ fontSize: 'clamp(2rem, 6vw, 4.5rem)', fontWeight: '900', color: '#eb54ff', display: 'block', lineHeight: 1 }}>{n}</span>
                                <span style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.55)', letterSpacing: '2px', marginTop: '0.5rem', display: 'block' }}>{l}</span>
                              </div>
                              {i < 3 && <span className="future-countdown-sep" style={{ fontSize: 'clamp(1.5rem, 4vw, 3.5rem)', color: 'rgba(255,255,255,0.15)', lineHeight: 1 }}>:</span>}
                            </div>
                          ))}
                        </div>
                        <button
                          onClick={() => showAdminToast('¡Inscripción lista!', 'Tu registro para el evento ha sido confirmado.', 'success')}
                          style={{ background: 'linear-gradient(90deg,#af1daa,#eb54ff)', color: '#FFF', border: 'none', padding: '0.9rem 2.8rem', borderRadius: '9999px', fontWeight: '800', fontSize: '1rem', cursor: 'pointer', letterSpacing: '0.5px' }}
                        >
                          INSCRÍBETE AL EVENTO
                        </button>
                      </div>
                    )}

                    {/* ── EMPRESAS PATROCINADORAS / COLABORADORES OFICIALES (PÁGINA 3 DEL PDF) ── */}
                    <div style={{ backgroundColor: '#f4f4f4', padding: '4.5rem 2rem' }}>
                      <div style={{ maxWidth: '1200px', margin: '0 auto', textAlign: 'center' }}>
                        <span style={{ color: '#af1daa', fontSize: '0.75rem', fontWeight: '800', letterSpacing: '2px', textTransform: 'uppercase' }}>COLABORADORES OFICIALES</span>
                        <h2 style={{ fontSize: '2.4rem', fontWeight: '800', color: '#1E1B4B', marginTop: '0.4rem', marginBottom: '2.5rem' }}>Empresas Patrocinadoras</h2>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2rem', maxWidth: '1080px', margin: '0 auto' }} className="events-grid-3col">
                          {/* LOGO 1: CREMADES & CALVO-SOTELO */}
                          <div className="card-hover" style={{ backgroundColor: '#FFFFFF', borderRadius: '24px', padding: '2.5rem 2rem', border: '1.5px solid #e6affc', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', boxShadow: '0 8px 25px rgba(175, 29, 170, 0.08)', minHeight: '165px', transition: 'all 0.3s ease' }}>
                            <span style={{ color: '#af1daa', fontSize: '0.72rem', fontWeight: '800', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '1.25rem' }}>FIRMA INTERNACIONAL</span>
                            <img src="/Logo/Logo Cremades.webp?v=2" alt="Cremades & Calvo-Sotelo Abogados" style={{ maxHeight: '76px', maxWidth: '85%', objectFit: 'contain' }} />
                          </div>

                          {/* LOGO 2: PRECIADO ABOGADOS */}
                          <div className="card-hover" style={{ backgroundColor: '#FFFFFF', borderRadius: '24px', padding: '2.5rem 2rem', border: '1.5px solid #e6affc', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', boxShadow: '0 8px 25px rgba(175, 29, 170, 0.08)', minHeight: '165px', transition: 'all 0.3s ease' }}>
                            <span style={{ color: '#af1daa', fontSize: '0.72rem', fontWeight: '800', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '1.25rem' }}>FIRMA COLABORADORA</span>
                            <img src="/Logo/Logo Preciado.webp?v=2" alt="Preciado Abogados" style={{ maxHeight: '76px', maxWidth: '85%', objectFit: 'contain' }} />
                          </div>

                          {/* LOGO 3: WIC COLOMBIA */}
                          <div className="card-hover" style={{ backgroundColor: '#FFFFFF', borderRadius: '24px', padding: '2.5rem 2rem', border: '1.5px solid #e6affc', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', boxShadow: '0 8px 25px rgba(175, 29, 170, 0.08)', minHeight: '165px', transition: 'all 0.3s ease' }}>
                            <span style={{ color: '#af1daa', fontSize: '0.72rem', fontWeight: '800', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '1.25rem' }}>ORGANIZACIÓN</span>
                            <img src="/Logo/Logo WIC COL  (1).webp" alt="WIC Colombia" style={{ maxHeight: '72px', maxWidth: '85%', objectFit: 'contain' }} />
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* ── BANNER INTERESADO EN AUSPICIAR (MORADO OSCURO) ── */}
                    <div className="reveal event-sponsor-banner" style={{ background: 'linear-gradient(105deg,#4A0772,#7E22CE)', padding: '4rem 2rem', textAlign: 'center', color: '#FFFFFF' }}>
                      <span style={{ fontSize: '0.72rem', letterSpacing: '2px', textTransform: 'uppercase', color: 'rgba(255,255,255,0.7)' }}>¿TIENES UNA EMPRESA?</span>
                      <h2 style={{ fontSize: '2.2rem', fontWeight: '800', margin: '0.75rem 0 1rem', maxWidth: '600px', marginLeft: 'auto', marginRight: 'auto', lineHeight: '1.25', color: '#FFFFFF' }}>
                        Interesado en Auspiciar este Evento
                      </h2>
                      <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '1rem', maxWidth: '520px', margin: '0 auto 2rem', lineHeight: '1.6' }}>
                        Maximiza la visibilidad de tu empresa frente a los líderes de cumplimiento más influyentes de Colombia.
                      </p>
                      <button
                        onClick={() => showAdminToast('Solicitud recibida', 'Gracias por tu interés. Nos pondremos en contacto contigo pronto.', 'success')}
                        style={{ backgroundColor: '#FFFFFF', color: '#af1daa', border: 'none', padding: '0.85rem 2.5rem', borderRadius: '9999px', fontWeight: '800', fontSize: '0.95rem', cursor: 'pointer' }}
                      >
                        CONTACTAR AL ORGANIZADOR
                      </button>
                    </div>

                  </div>
                ) : (
                  /* VISTA PRINCIPAL DE EVENTOS */
                  <div>
                    
                    {/* 2. SECCIÓN PRÓXIMOS EVENTOS (MOSTRAR ÚNICAMENTE 'No hay próximos eventos') */}
                    <div style={{ marginBottom: '4rem' }}>
                      <div style={{ borderLeft: '4px solid #af1daa', paddingLeft: '1rem', marginBottom: '1.5rem' }}>
                        <h2 style={{ fontSize: '1.8rem', fontFamily: "'Montserrat', sans-serif", color: '#1E1B4B', textTransform: 'uppercase', margin: 0 }}>
                          Próximos Eventos
                        </h2>
                      </div>

                      <div style={{
                        backgroundColor: '#f4f4f4',
                        border: '1.5px solid #e6affc',
                        borderRadius: '16px',
                        padding: '3.5rem 2rem',
                        textAlign: 'center',
                        boxShadow: '0 4px 20px rgba(175, 29, 170, 0.05)'
                      }}>
                        <Calendar size={44} style={{ color: '#af1daa', marginBottom: '1rem' }} />
                        <h3 style={{ fontSize: '1.6rem', fontWeight: '800', color: '#1E1B4B', marginBottom: '0.5rem' }}>
                          No hay próximos eventos
                        </h3>
                        <p style={{ color: '#475569', fontSize: '0.95rem', maxWidth: '520px', margin: '0 auto', lineHeight: '1.6' }}>
                          Próximamente estaremos anunciando nuestras nuevas conferencias, paneles y espacios de networking para 2026.
                        </p>
                      </div>
                    </div>

                    {/* 3. SECCIÓN EVENTOS PREVIOS / REALIZADOS (3 TARJETAS LADO A LADO EN GRILLA DE 3 COLUMNAS) */}
                    <div style={{ marginBottom: '4rem' }}>
                      <div style={{ borderLeft: '4px solid #af1daa', paddingLeft: '1rem', marginBottom: '1.5rem' }}>
                        <h2 style={{ fontSize: '1.8rem', fontFamily: "'Montserrat', sans-serif", color: '#1E1B4B', textTransform: 'uppercase', margin: 0 }}>
                          Eventos Previos Realizados
                        </h2>
                      </div>

                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem' }} className="events-grid-3col">
                        
                        {/* TARJETAS 1 Y 2: EVENTOS REALIZADOS (2DO Y 1ER DESAYUNO WIC COLOMBIA) */}
                        {[
                          {
                            id: 'desayuno-2',
                            summary: 'Espacio cercano de relacionamiento, diálogo y lanzamiento oficial de wiccolombia.com junto a nuestras fundadoras e integrantes.'
                          },
                          {
                            id: 'desayuno-1',
                            summary: 'Encuentro de alta dirección y liderazgo de mujeres líderes en Gobierno Corporativo, Riesgos y Compliance.'
                          }
                        ].map(({ id, summary }) => {
                          const ev = EVENTS_DATA[id];
                          return (
                            <div
                              key={ev.id}
                              className="card-hover"
                              onClick={() => openEventDetail(ev.id)}
                              style={{
                                backgroundColor: '#FFFFFF',
                                borderRadius: '20px',
                                border: '1.5px solid #e6affc',
                                overflow: 'hidden',
                                boxShadow: '0 8px 24px rgba(175, 29, 170, 0.08)',
                                cursor: 'pointer',
                                display: 'flex',
                                flexDirection: 'column',
                                transition: 'all 0.3s ease'
                              }}
                            >
                              <div style={{ position: 'relative', height: '190px', backgroundColor: '#e6affc', overflow: 'hidden' }}>
                                <img
                                  src={ev.heroImage}
                                  alt={ev.title}
                                  loading="lazy"
                                  decoding="async"
                                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                  onError={(e) => { (e.target as HTMLImageElement).src = '/Fotos/Imagen para Inicio - Eventos 04.webp'; }}
                                />
                                <span style={{
                                  position: 'absolute',
                                  top: '0.75rem',
                                  left: '0.75rem',
                                  backgroundColor: '#af1daa',
                                  color: '#FFFFFF',
                                  padding: '0.3rem 0.75rem',
                                  fontSize: '0.65rem',
                                  fontWeight: '800',
                                  letterSpacing: '1px',
                                  borderRadius: '9999px',
                                  boxShadow: '0 2px 8px rgba(0,0,0,0.2)'
                                }}>
                                  {ev.badge}
                                </span>
                                <span style={{
                                  position: 'absolute',
                                  bottom: '0.75rem',
                                  right: '0.75rem',
                                  backgroundColor: '#eb54ff',
                                  color: '#FFFFFF',
                                  padding: '0.3rem 0.75rem',
                                  borderRadius: '9999px',
                                  fontSize: '0.7rem',
                                  fontWeight: '800',
                                  boxShadow: '0 2px 8px rgba(0,0,0,0.2)'
                                }}>
                                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                                    <Sparkles size={13} style={{ fill: '#FFFFFF' }} /> {ev.attendeesCount}
                                  </span>
                                </span>
                              </div>

                              <div style={{ padding: '1.5rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                                <h3 style={{ fontSize: '1.25rem', fontFamily: "'Montserrat', sans-serif", color: '#1E1B4B', fontWeight: '800', marginBottom: '0.5rem', lineHeight: '1.3' }}>
                                  {ev.title}
                                </h3>

                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#64748B', fontSize: '0.82rem', fontWeight: '600', marginBottom: '0.85rem' }}>
                                  <MapPin size={15} style={{ color: '#af1daa' }} /> {ev.location}
                                </div>

                                <p style={{ color: '#475569', fontSize: '0.85rem', lineHeight: '1.6', marginBottom: '1.5rem', flex: 1, display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                                  {summary}
                                </p>

                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    openEventDetail(ev.id);
                                  }}
                                  style={{
                                    width: '100%',
                                    background: 'linear-gradient(135deg, #af1daa 0%, #eb54ff 100%)',
                                    color: '#FFFFFF',
                                    border: 'none',
                                    padding: '0.75rem 1.25rem',
                                    borderRadius: '9999px',
                                    fontWeight: '800',
                                    fontSize: '0.85rem',
                                    cursor: 'pointer',
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    gap: '0.4rem',
                                    boxShadow: '0 4px 14px rgba(175, 29, 170, 0.3)'
                                  }}
                                >
                                  Ver Información Completa <ChevronRight size={16} />
                                </button>
                              </div>
                            </div>
                          );
                        })}

                        {/* TARJETA 3: PRÓXIMAMENTE - PRÓXIMO EVENTO */}
                        <div 
                          style={{
                            backgroundColor: '#FFFFFF',
                            borderRadius: '20px',
                            border: '2px dashed #e6affc',
                            overflow: 'hidden',
                            boxShadow: '0 4px 14px rgba(175, 29, 170, 0.04)',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            justifyContent: 'center',
                            padding: '2.5rem 1.5rem',
                            textAlign: 'center',
                            minHeight: '380px'
                          }}
                        >
                          <div style={{ width: '60px', height: '60px', borderRadius: '50%', backgroundColor: '#f4f4f4', border: '1.5px solid #e6affc', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.25rem' }}>
                            <Calendar size={26} style={{ color: '#af1daa' }} />
                          </div>
                          <span style={{ backgroundColor: 'rgba(230, 175, 252, 0.25)', color: '#af1daa', padding: '0.35rem 0.9rem', borderRadius: '9999px', fontSize: '0.72rem', fontWeight: '800', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '0.85rem' }}>
                            PRÓXIMAMENTE
                          </span>
                          <h3 style={{ fontSize: '1.3rem', fontFamily: "'Montserrat', sans-serif", color: '#1E1B4B', fontWeight: '800', marginBottom: '0.5rem' }}>
                            Muy pronto, otro evento
                          </h3>
                          <p style={{ color: '#64748B', fontSize: '0.85rem', lineHeight: '1.6', maxWidth: '240px', margin: '0 auto 1.5rem' }}>
                            Estamos preparando nuevos espacios de networking y conferencias técnicas para nuestra comunidad.
                          </p>
                          <span style={{ color: '#eb54ff', fontSize: '0.8rem', fontWeight: '700', letterSpacing: '0.5px', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                            <Sparkles size={14} style={{ fill: '#eb54ff' }} /> Próxima fecha 2026
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* 4. BLOQUE AUSPICIADOR EMPRESARIAL (SEGÚN OBSERVACIONES DE PÁGINA 3 DEL PDF) */}
                    <div className="reveal" style={{ backgroundColor: '#FFFFFF', borderRadius: '20px', padding: '3rem 2.5rem', border: '1.5px solid #e6affc', boxShadow: '0 10px 30px rgba(175, 29, 170, 0.08)', display: 'grid', gridTemplateColumns: '1fr 320px', gap: '3rem', alignItems: 'center' }}>
                      <div>
                        <h2 style={{ fontSize: '2.1rem', color: '#1E1B4B', fontWeight: '800', marginBottom: '0.85rem', lineHeight: '1.25' }}>
                          ¿Quieres posicionar tu empresa ante el círculo más influyente de la alta dirección y el compliance en Colombia?
                        </h2>
                        <p style={{ color: '#64748B', fontSize: '0.95rem', marginBottom: '2rem', lineHeight: '1.6' }}>
                          Conecta tu marca directamente con quienes lideran la integridad corporativa en el país.
                        </p>
                        <button 
                          onClick={() => showAdminToast('¡Gracias por tu interés!', 'Nuestro equipo se pondrá en contacto contigo sobre auspicio en WIC Colombia.', 'success')}
                          style={{
                            backgroundColor: '#af1daa',
                            color: '#FFFFFF',
                            border: 'none',
                            padding: '0.85rem 2.25rem',
                            borderRadius: '9999px',
                            fontWeight: '800',
                            fontSize: '0.9rem',
                            letterSpacing: '0.5px',
                            cursor: 'pointer',
                            boxShadow: '0 4px 14px rgba(175, 29, 170, 0.3)'
                          }}
                        >
                          Sé auspiciador de WIC
                        </button>
                      </div>

                      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <div className="card-hover" style={{ backgroundColor: '#f4f4f4', padding: '1rem 1.5rem', borderRadius: '12px', border: '1px solid #e6affc', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <span style={{ fontSize: '2rem', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: '800', color: '#af1daa' }}>+75</span>
                          <span style={{ fontSize: '0.75rem', fontWeight: '800', color: '#64748B', letterSpacing: '1px' }}>MIEMBROS</span>
                        </div>
                        <div className="card-hover" style={{ backgroundColor: '#f4f4f4', padding: '1rem 1.5rem', borderRadius: '12px', border: '1px solid #e6affc', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <span style={{ fontSize: '2rem', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: '800', color: '#af1daa' }}>+10</span>
                          <span style={{ fontSize: '0.75rem', fontWeight: '800', color: '#64748B', letterSpacing: '1px', textAlign: 'right' }}>BENEFICIOS EXCLUSIVOS</span>
                        </div>
                        <div className="card-hover" style={{ backgroundColor: '#f4f4f4', padding: '1rem 1.5rem', borderRadius: '12px', border: '1px solid #e6affc', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <span style={{ fontSize: '2rem', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: '800', color: '#af1daa' }}>+5</span>
                          <span style={{ fontSize: '0.75rem', fontWeight: '800', color: '#64748B', letterSpacing: '1px', textAlign: 'right' }}>EVENTOS AL AÑO</span>
                        </div>
                      </div>
                    </div>

                  </div>
                )}

              </div>
            </div>

          </div>
        )}

        {/* ---------------------------------------------------- */}
        {/* PÁGINA 3: MIEMBROS                                   */}
        {/* ---------------------------------------------------- */}
        {activeTab === 'miembros' && (
          <div className="fade-in">
            
            {/* PORTADA MIEMBROS - PANTALLA COMPLETA */}
            <section style={{ 
              position: 'relative', 
              height: 'calc(100vh - 75px)', 
              minHeight: '550px',
              backgroundColor: '#0A1128', 
              display: 'flex', 
              alignItems: 'center',
              justifyContent: 'center',
              color: '#FFFFFF'
            }}>
              <img 
                src="/Fotos/Imagen de portada Miembros - 09.webp" 
                alt="Miembros WIC Colombia" 
                style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.35 }}
              />
              <div style={{ position: 'relative', zIndex: 2, textAlign: 'center', padding: '0 1.5rem', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <span className="anim-fade-up anim-d1" style={{ 
                  backgroundColor: 'rgba(230, 175, 252, 0.18)', 
                  color: '#e6affc', 
                  border: '1px solid rgba(230, 175, 252, 0.4)',
                  backdropFilter: 'blur(6px)',
                  padding: '0.45rem 1.4rem', 
                  borderRadius: '9999px', 
                  fontSize: '0.78rem', 
                  fontWeight: '800', 
                  marginBottom: '1.25rem',
                  letterSpacing: '2px',
                  textTransform: 'uppercase',
                  display: 'inline-block',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
                }}>
                  DIRECTORIO PROFESIONAL
                </span>
                <h1 className="anim-fade-up anim-d2" style={{ color: '#FFFFFF', fontSize: 'clamp(2.2rem, 3.8vw, 3.4rem)', fontWeight: '800', marginBottom: '1.25rem', maxWidth: '1100px', width: '100%', lineHeight: '1.15' }}>
                  Nuestras afiliadas<br />y patrocinadores
                </h1>
                <p className="anim-fade-up anim-d3" style={{ color: '#F1F5F9', fontSize: '1.2rem', maxWidth: '780px', lineHeight: '1.7', margin: '0 auto' }}>
                  Líderes de alto nivel y empresas aliadas unidas por la excelencia en compliance.
                </p>
              </div>
            </section>

            <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '4rem 1.5rem' }}>
              
              {/* BUSCADOR Y FILTRADO POR DESPLEGABLE (INPUT LIST) DE TAGS */}
              <div className="reveal" style={{ 
                backgroundColor: '#FFFFFF', 
                padding: '1.75rem 2rem', 
                borderRadius: '1.25rem', 
                boxShadow: '0 4px 20px rgba(0,0,0,0.04)',
                border: '1px solid #E2E8F0',
                marginBottom: '3rem',
                maxWidth: '960px',
                margin: '0 auto 3rem auto',
                position: 'relative',
                zIndex: 30
              }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '1.25rem', alignItems: 'center' }}>
                  
                  {/* BARRA DE BÚSQUEDA POR TEXTO */}
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem',
                    backgroundColor: '#F8FAFC',
                    border: '1px solid #CBD5E1',
                    borderRadius: '10px',
                    padding: '0.75rem 1.25rem',
                  }}>
                    <Search size={20} style={{ color: '#af1daa', flexShrink: 0 }} />
                    <input 
                      type="text"
                      placeholder="Buscar por nombre de afiliada, cargo o sector..."
                      value={searchMember}
                      onChange={(e) => setSearchMember(e.target.value)}
                      style={{
                        border: 'none',
                        outline: 'none',
                        width: '100%',
                        fontSize: '0.95rem',
                        fontFamily: 'inherit',
                        backgroundColor: 'transparent',
                        color: '#1E1B4B'
                      }}
                    />
                    {searchMember && (
                      <button 
                        onClick={() => setSearchMember('')} 
                        style={{ background: 'none', border: 'none', color: '#94A3B8', cursor: 'pointer' }}
                        title="Limpiar búsqueda"
                      >
                        <X size={18} />
                      </button>
                    )}
                  </div>

                  {/* INPUT LIST DESPLEGABLE PERSONALIZADO DE ESPECIALIDADES / TAGS */}
                  <div style={{ position: 'relative' }}>
                    <div 
                      onClick={() => setIsTagDropdownOpen(!isTagDropdownOpen)}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        backgroundColor: selectedTag !== 'Todos' ? '#f4f4f4' : '#F8FAFC',
                        border: selectedTag !== 'Todos' ? '1.5px solid #af1daa' : '1px solid #CBD5E1',
                        borderRadius: '10px',
                        padding: '0.75rem 1.25rem',
                        cursor: 'pointer',
                        userSelect: 'none',
                        transition: 'all 0.2s ease',
                        boxShadow: isTagDropdownOpen ? '0 0 0 3px rgba(170,38,179,0.15)' : 'none'
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', overflow: 'hidden' }}>
                        <Filter size={16} style={{ color: selectedTag !== 'Todos' ? '#af1daa' : '#64748B', flexShrink: 0 }} />
                        <span style={{ fontSize: '0.88rem', fontWeight: selectedTag !== 'Todos' ? '700' : '600', color: selectedTag !== 'Todos' ? '#af1daa' : '#334155', whiteSpace: 'nowrap', textOverflow: 'ellipsis', overflow: 'hidden' }}>
                          {selectedTag === 'Todos' ? 'Todas las Especialidades / Tags' : `Tag: ${selectedTag}`}
                        </span>
                      </div>
                      <ChevronDown size={18} style={{ color: selectedTag !== 'Todos' ? '#af1daa' : '#64748B', transform: isTagDropdownOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s ease', flexShrink: 0 }} />
                    </div>

                    {/* MENÚ FLOTANTE DESPLEGABLE CON SCROLLBAR ELEGANTE */}
                    {isTagDropdownOpen && (
                      <div style={{
                        position: 'absolute',
                        top: 'calc(100% + 0.5rem)',
                        left: 0,
                        right: 0,
                        backgroundColor: '#FFFFFF',
                        borderRadius: '12px',
                        boxShadow: '0 12px 32px rgba(0, 0, 0, 0.15)',
                        border: '1px solid #E2E8F0',
                        zIndex: 50,
                        maxHeight: '260px',
                        overflowY: 'auto',
                        padding: '0.4rem'
                      }}>
                        <div 
                          onClick={() => { setSelectedTag('Todos'); setIsTagDropdownOpen(false); }}
                          style={{
                            padding: '0.65rem 1rem',
                            borderRadius: '8px',
                            fontSize: '0.85rem',
                            fontWeight: selectedTag === 'Todos' ? '700' : '500',
                            color: selectedTag === 'Todos' ? '#af1daa' : '#334155',
                            backgroundColor: selectedTag === 'Todos' ? '#f4f4f4' : 'transparent',
                            cursor: 'pointer',
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            marginBottom: '0.2rem'
                          }}
                        >
                          <span>Todas las Especialidades</span>
                          {selectedTag === 'Todos' && <CheckCircle2 size={14} style={{ color: '#af1daa' }} />}
                        </div>

                        {availableMemberTags.map((tag) => {
                          const isSelected = selectedTag === tag;
                          return (
                            <div
                              key={tag}
                              onClick={() => { setSelectedTag(tag); setIsTagDropdownOpen(false); }}
                              style={{
                                padding: '0.65rem 1rem',
                                borderRadius: '8px',
                                fontSize: '0.85rem',
                                fontWeight: isSelected ? '700' : '500',
                                color: isSelected ? '#af1daa' : '#475569',
                                backgroundColor: isSelected ? '#f4f4f4' : 'transparent',
                                cursor: 'pointer',
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                marginBottom: '0.15rem'
                              }}
                            >
                              <span>{tag}</span>
                              {isSelected && <CheckCircle2 size={14} style={{ color: '#af1daa' }} />}
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>

                </div>

                {/* INDICADOR Y BOTÓN RESTABLECER */}
                {(searchMember || selectedTag !== 'Todos') && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1.25rem', paddingTop: '1rem', borderTop: '1px solid #F1F5F9' }}>
                    <span style={{ fontSize: '0.85rem', color: '#64748B' }}>
                      Filtrando por: {selectedTag !== 'Todos' && <strong style={{ color: '#af1daa' }}>Tag: {selectedTag}</strong>} {searchMember && <span style={{ marginLeft: '0.4rem' }}>Texto: "{searchMember}"</span>}
                    </span>
                    <button 
                      onClick={() => { setSearchMember(''); setSelectedTag('Todos'); }}
                      style={{ background: 'none', border: 'none', color: '#af1daa', fontSize: '0.8rem', fontWeight: '700', cursor: 'pointer', textDecoration: 'underline' }}
                    >
                      Limpiar filtros
                    </button>
                  </div>
                )}
              </div>

              {/* GRID DE MIEMBROS O ESTADO VACÍO */}
              {(() => {
                const normalizeText = (str: string) => 
                  (str || '')
                    .toLowerCase()
                    .normalize('NFD')
                    .replace(/[\u0300-\u036f]/g, '');

                const query = normalizeText(searchMember);
                const tagQuery = normalizeText(selectedTag);

                const filteredMembers = membersList.filter(member => {
                  const matchesSearch = !query || 
                    normalizeText(member.name).includes(query) ||
                    normalizeText(member.currentCargo).includes(query) ||
                    normalizeText(member.sector).includes(query) ||
                    normalizeText(member.role).includes(query) ||
                    normalizeText(member.profession).includes(query) ||
                    (member.tags || []).some(tag => normalizeText(tag).includes(query));

                  const matchesTag = selectedTag === 'Todos' || 
                    (member.tags || []).some(tag => normalizeText(tag) === tagQuery);

                  return matchesSearch && matchesTag;
                }).sort((a, b) => {
                  const aFounder = a.isFoundingMember ? 1 : 0;
                  const bFounder = b.isFoundingMember ? 1 : 0;
                  return bFounder - aFounder;
                });

                if (filteredMembers.length === 0) {
                  return (
                    <div style={{ textAlign: 'center', padding: '4rem 2rem', backgroundColor: '#FFFFFF', borderRadius: '1.25rem', border: '1px solid #E2E8F0', margin: '2rem 0', boxShadow: '0 4px 15px rgba(0,0,0,0.02)' }}>
                      <Users size={48} style={{ color: '#CBD5E1', marginBottom: '1rem' }} />
                      <h3 style={{ fontSize: '1.25rem', color: '#1E1B4B', fontWeight: '700', marginBottom: '0.5rem' }}>
                        No se encontraron afiliadas
                      </h3>
                      <p style={{ color: '#64748B', fontSize: '0.95rem', maxWidth: '480px', margin: '0 auto 1.5rem', lineHeight: '1.6' }}>
                        No hay coincidencias para tu búsqueda actual. Intenta probar con otro nombre, cargo o restableciendo los filtros.
                      </p>
                      <button 
                        onClick={() => { setSearchMember(''); setSelectedTag('Todos'); }}
                        style={{ backgroundColor: '#af1daa', color: '#FFFFFF', border: 'none', padding: '0.65rem 1.6rem', borderRadius: '8px', fontWeight: '700', fontSize: '0.85rem', cursor: 'pointer' }}
                      >
                        Ver todas las miembros
                      </button>
                    </div>
                  );
                }

                const formatTag = (tag: string) => {
                  if (!tag) return '';
                  const words = tag.trim().split(/\s+/);
                  if (words.length > 2) {
                    return `${words[0]} ${words[1]}...`;
                  }
                  return tag;
                };

                return (
                  <div className="members-grid" style={{ position: 'relative', zIndex: 1 }}>
                    {filteredMembers.map((member, idx) => {
                      const isFounder = !!member.isFoundingMember;
                      return (
                      <div 
                        key={member.id}
                        className={`card-hover anim-scale-in anim-d${(idx % 4) + 1}`}
                        style={{ 
                          backgroundColor: '#FFFFFF', 
                          borderRadius: '1.25rem', 
                          overflow: 'hidden', 
                          border: '1px solid #E2E8F0',
                          boxShadow: '0 4px 15px rgba(0,0,0,0.03)',
                          display: 'flex',
                          flexDirection: 'column',
                          transition: 'all 0.3s ease'
                        }}
                      >
                        {/* CONTENEDOR DE FOTO */}
                        <div style={{ height: '320px', overflow: 'hidden', backgroundColor: '#CBD5E1', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', borderBottom: '1px solid #F1F5F9' }}>
                          <img 
                            src={member.photo} 
                            alt={`Fotografía profesional de ${member.name} - WIC Colombia`}
                            loading="lazy"
                            decoding="async"
                            style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: parseImageMeta(member.photo, { x: 50, y: 15 }).objectPosition, backgroundColor: '#CBD5E1' }}
                            onError={(e) => {
                              (e.target as HTMLImageElement).style.backgroundColor = '#CBD5E1';
                            }}
                          />
                          {/* ETIQUETA EN LA FOTO: PEGADA A LA IZQUIERDA Y AJUSTADA AL ANCHO DEL TEXTO */}
                          <span style={{ 
                            position: 'absolute', 
                            bottom: '0.75rem', 
                            left: '1rem', 
                            maxWidth: 'calc(100% - 2rem)',
                            width: 'fit-content',
                            display: 'inline-flex',
                            alignItems: 'center',
                            background: 'linear-gradient(135deg, #1E1B4B 0%, #3B0764 50%, #4A044E 100%)', 
                            color: '#FFFFFF', 
                            padding: '0.24rem 0.65rem', 
                            borderRadius: '9999px', 
                            fontSize: '0.58rem', 
                            fontWeight: '700',
                            letterSpacing: '0.3px',
                            textTransform: 'uppercase',
                            boxShadow: '0 4px 14px rgba(15, 23, 42, 0.45)',
                            border: '1px solid rgba(255, 255, 255, 0.18)',
                            lineHeight: '1.2',
                            whiteSpace: 'nowrap',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis'
                          }}>
                            {member.sector || 'ESPECIALISTA EN COMPLIANCE'}
                          </span>
                        </div>

                        {/* CUERPO DE LA TARJETA */}
                        <div style={{ padding: '1.5rem 1.4rem 1.4rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                          <div style={{ color: '#af1daa', fontWeight: '700', fontSize: '0.78rem', marginBottom: '0.3rem' }}>
                            {member.role}
                          </div>
                          <h3 style={{ fontSize: '1.15rem', marginBottom: '0.45rem', lineHeight: '1.3', color: '#1E1B4B', fontWeight: '800' }}>
                            {member.name.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join(' ')}
                          </h3>
                          <p style={{ color: '#64748B', fontSize: '0.82rem', marginBottom: '0.9rem', lineHeight: '1.45', height: '2.4rem', overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', textOverflow: 'ellipsis' }}>
                            {member.currentCargo}
                          </p>

                          {/* ESPECIALIDADES / COMPETENCIAS DE MIEMBRO: EXACTAMENTE DOS FILAS, CON PUNTOS SUSPENSIVOS Y BADGE +N */}
                          {member.tags && member.tags.length > 0 && (
                            <div style={{ marginBottom: '1.25rem' }}>
                              <span style={{ fontSize: '0.64rem', fontWeight: '700', color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.5px', display: 'block', marginBottom: '0.4rem' }}>
                                ESPECIALIDADES & COMPETENCIAS:
                              </span>
                              <div style={{ 
                                display: 'flex', 
                                gap: '0.35rem', 
                                rowGap: '0.4rem', 
                                flexWrap: 'wrap', 
                                alignItems: 'center',
                                minHeight: '3.4rem',
                                padding: '2px 0 4px 0'
                              }}>
                                {member.tags.slice(0, 3).map((tag, tIdx) => (
                                  <span 
                                    key={tIdx} 
                                    onClick={(e) => { e.stopPropagation(); setSelectedTag(tag); }}
                                    title={tag}
                                    style={{ 
                                      backgroundColor: '#FAF5FF', 
                                      color: '#af1daa', 
                                      border: '1px solid #F0ABFC', 
                                      fontSize: '0.54rem', 
                                      fontWeight: '600', 
                                      padding: '0.18rem 0.45rem', 
                                      borderRadius: '4px',
                                      cursor: 'pointer',
                                      lineHeight: '1.2',
                                      transition: 'all 0.2s ease',
                                      display: 'inline-flex',
                                      alignItems: 'center',
                                      whiteSpace: 'nowrap'
                                    }}
                                  >
                                    {formatTag(tag)}
                                  </span>
                                ))}
                                {member.tags.length > 3 && (
                                  <span 
                                    onClick={(e) => { e.stopPropagation(); setSelectedMember(member); }}
                                    title={`Ver todas (${member.tags.length})`}
                                    style={{ 
                                      fontSize: '0.54rem', 
                                      color: '#af1daa', 
                                      fontWeight: '700', 
                                      backgroundColor: '#FAF5FF', 
                                      border: '1px dashed #F0ABFC', 
                                      padding: '0.18rem 0.42rem', 
                                      borderRadius: '4px', 
                                      cursor: 'pointer',
                                      lineHeight: '1.2',
                                      whiteSpace: 'nowrap',
                                      display: 'inline-flex',
                                      alignItems: 'center'
                                    }}
                                  >
                                    +{member.tags.length - 3}
                                  </span>
                                )}
                              </div>
                            </div>
                          )}

                          {/* BOTÓN: SÓLIDO PARA FUNDADORAS, LINEAL PARA DEMÁS MIEMBROS ('VER PERFIL PROFESIONAL') */}
                          <button 
                            className={isFounder ? "btn btn-fuchsia" : "btn btn-outline-fuchsia"}
                            onClick={() => setSelectedMember(member)}
                            style={{ 
                              width: '100%', 
                              justifyContent: 'center', 
                              fontSize: '0.9rem',
                              marginTop: 'auto',
                              padding: '0.75rem 1.25rem',
                              backgroundColor: isFounder ? '#af1daa' : 'transparent',
                              color: isFounder ? '#FFFFFF' : '#af1daa',
                              border: isFounder ? 'none' : '2px solid #af1daa',
                              boxShadow: isFounder ? '0 4px 14px rgba(175, 29, 170, 0.4)' : 'none',
                              fontWeight: isFounder ? '800' : '600'
                            }}
                          >
                            Ver Perfil Profesional
                          </button>
                        </div>
                      </div>
                      );
                    })}
                  </div>
                );
              })()}

              {/* ── BANNER FRASE OFICIAL EN COLOR CORPORATIVO WIC (PÁGINA 1 Y 2 DEL PDF) ── */}
              <div className="reveal" style={{ 
                background: 'linear-gradient(135deg, #7B1FA2 0%, #af1daa 50%, #eb54ff 100%)', 
                borderRadius: '18px', 
                padding: '2.25rem 2rem', 
                textAlign: 'center', 
                marginTop: '4.5rem',
                marginBottom: '3.5rem',
                boxShadow: '0 12px 32px rgba(175, 29, 170, 0.28)',
                border: '1px solid rgba(255, 255, 255, 0.22)'
              }}>
                <p style={{ 
                  color: '#FFFFFF', 
                  fontSize: 'clamp(1.05rem, 2vw, 1.3rem)', 
                  fontWeight: '700', 
                  margin: 0, 
                  lineHeight: '1.6',
                  letterSpacing: '0.2px',
                  maxWidth: '920px',
                  marginLeft: 'auto',
                  marginRight: 'auto'
                }}>
                  Unirte a nuestra comunidad te brinda la oportunidad de seguir creciendo junto a la red más importante de <strong>Compliance</strong>.
                </p>
              </div>

              {/* ── SECCIÓN EMPRESAS AFILIADAS (PÁGINA 2 DEL PDF) ── */}
              <div className="reveal" style={{ 
                backgroundColor: '#FFFFFF', 
                borderRadius: '24px', 
                padding: '3.5rem 2.5rem', 
                border: '1.5px solid #e6affc', 
                boxShadow: '0 8px 30px rgba(175, 29, 170, 0.06)',
                marginBottom: '3.5rem',
                textAlign: 'center'
              }}>
                <span style={{ color: '#af1daa', fontSize: '0.75rem', fontWeight: '800', letterSpacing: '2px', textTransform: 'uppercase', display: 'block', marginBottom: '0.35rem' }}>
                  ALIANZAS Y FIRMAS CORPORATIVAS
                </span>
                <h2 style={{ fontSize: '2.3rem', fontWeight: '800', color: '#1E1B4B', marginTop: 0, marginBottom: '0.75rem', letterSpacing: '-0.5px' }}>
                  Empresas Afiliadas
                </h2>
                <p style={{ color: '#64748B', fontSize: '1rem', maxWidth: '640px', margin: '0 auto 2.5rem', lineHeight: '1.6' }}>
                  Organizaciones y firmas de primer nivel unidas por el fortalecimiento de la cultura de integridad y cumplimiento en Colombia.
                </p>

                {/* GRILLA DE LOGOS EN TAMAÑO DESTACADO (QUE SE NOTEN GRANDE) */}
                <div style={{ maxWidth: '1080px', margin: '0 auto' }} className="events-grid-3col">
                  {/* LOGO 1: CREMADES & CALVO-SOTELO */}
                  <div className="card-hover" style={{ 
                    backgroundColor: '#FAF5FF', 
                    borderRadius: '20px', 
                    padding: '2.25rem 2rem', 
                    border: '1.5px solid #e6affc', 
                    display: 'flex', 
                    flexDirection: 'column', 
                    alignItems: 'center', 
                    justifyContent: 'center', 
                    boxShadow: '0 4px 16px rgba(175, 29, 170, 0.06)', 
                    minHeight: '150px',
                    transition: 'all 0.3s ease'
                  }}>
                    <span style={{ color: '#af1daa', fontSize: '0.68rem', fontWeight: '800', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '1rem' }}>
                      FIRMA INTERNACIONAL
                    </span>
                    <img 
                      src="/Logo/Logo Cremades.webp?v=2" 
                      alt="Cremades & Calvo-Sotelo Abogados" 
                      style={{ maxHeight: '72px', maxWidth: '85%', objectFit: 'contain' }} 
                    />
                  </div>

                  {/* LOGO 2: PRECIADO ABOGADOS */}
                  <div className="card-hover" style={{ 
                    backgroundColor: '#FAF5FF', 
                    borderRadius: '20px', 
                    padding: '2.25rem 2rem', 
                    border: '1.5px solid #e6affc', 
                    display: 'flex', 
                    flexDirection: 'column', 
                    alignItems: 'center', 
                    justifyContent: 'center', 
                    boxShadow: '0 4px 16px rgba(175, 29, 170, 0.06)', 
                    minHeight: '150px',
                    transition: 'all 0.3s ease'
                  }}>
                    <span style={{ color: '#af1daa', fontSize: '0.68rem', fontWeight: '800', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '1rem' }}>
                      FIRMA COLABORADORA
                    </span>
                    <img 
                      src="/Logo/Logo Preciado.webp?v=2" 
                      alt="Preciado Abogados" 
                      style={{ maxHeight: '72px', maxWidth: '85%', objectFit: 'contain' }} 
                    />
                  </div>

                  {/* LOGO 3: WIC COLOMBIA */}
                  <div className="card-hover" style={{ 
                    backgroundColor: '#FAF5FF', 
                    borderRadius: '20px', 
                    padding: '2.25rem 2rem', 
                    border: '1.5px solid #e6affc', 
                    display: 'flex', 
                    flexDirection: 'column', 
                    alignItems: 'center', 
                    justifyContent: 'center', 
                    boxShadow: '0 4px 16px rgba(175, 29, 170, 0.06)', 
                    minHeight: '150px',
                    transition: 'all 0.3s ease'
                  }}>
                    <span style={{ color: '#af1daa', fontSize: '0.68rem', fontWeight: '800', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '1rem' }}>
                      RED INSTITUCIONAL
                    </span>
                    <img 
                      src="/Logo/Logo WIC COL  (1).webp" 
                      alt="WIC Colombia" 
                      style={{ maxHeight: '68px', maxWidth: '85%', objectFit: 'contain' }} 
                    />
                  </div>
                </div>

                {/* INDICADOR ESTILO SLIDER / CARRUSEL (IDÉNTICO A LA CAPTURA DEL PDF) */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.45rem', marginTop: '2.25rem' }}>
                  <span style={{ width: '28px', height: '4px', backgroundColor: '#af1daa', borderRadius: '9999px', display: 'inline-block' }} />
                  <span style={{ width: '6px', height: '6px', backgroundColor: '#CBD5E1', borderRadius: '50%', display: 'inline-block' }} />
                  <span style={{ width: '6px', height: '6px', backgroundColor: '#CBD5E1', borderRadius: '50%', display: 'inline-block' }} />
                  <span style={{ width: '6px', height: '6px', backgroundColor: '#CBD5E1', borderRadius: '50%', display: 'inline-block' }} />
                  <span style={{ width: '6px', height: '6px', backgroundColor: '#CBD5E1', borderRadius: '50%', display: 'inline-block' }} />
                  <span style={{ width: '6px', height: '6px', backgroundColor: '#CBD5E1', borderRadius: '50%', display: 'inline-block' }} />
                </div>
              </div>

              {/* ── BANNER CTA EN LA PARTE INFERIOR DE MIEMBROS (PÁGINA 2 Y 3 DEL PDF) ── */}
              <div className="reveal" style={{ marginTop: '1rem' }}>
                <div style={{ backgroundColor: '#FFFFFF', borderRadius: '20px', padding: '3rem 2.5rem', border: '1.5px solid #e6affc', boxShadow: '0 10px 30px rgba(175, 29, 170, 0.08)', display: 'grid', gridTemplateColumns: '1fr 320px', gap: '3rem', alignItems: 'center' }}>
                  <div>
                    <h2 style={{ fontSize: '2.2rem', color: '#1E1B4B', fontWeight: '800', marginBottom: '0.85rem', lineHeight: '1.25' }}>
                      ¿Quiéres ser el próximo embajador de la integridad empresarial?
                    </h2>
                    <p style={{ color: '#64748B', fontSize: '0.95rem', marginBottom: '2rem', lineHeight: '1.6' }}>
                      Postula a la red líder de miembros en Compliance y destaca tu perfil.
                    </p>
                    <button 
                      onClick={() => showAdminToast('¡Gracias por tu interés!', 'Nos pondremos en contacto contigo pronto para tu vinculación a WIC Colombia.', 'success')}
                      style={{
                        backgroundColor: '#af1daa',
                        color: '#FFFFFF',
                        border: 'none',
                        padding: '0.85rem 2.25rem',
                        borderRadius: '9999px',
                        fontWeight: '800',
                        fontSize: '0.9rem',
                        letterSpacing: '0.5px',
                        cursor: 'pointer',
                        boxShadow: '0 4px 14px rgba(175, 29, 170, 0.3)'
                      }}
                    >
                      ÚNETE A WIC
                    </button>
                  </div>

                  {/* CAJAS DE ESTADÍSTICAS (NUMEROS CON FUENTE SANS-SERIF UNIFICADA) */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <div className="card-hover" style={{ backgroundColor: '#f4f4f4', padding: '1rem 1.5rem', borderRadius: '12px', border: '1px solid #e6affc', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: '2rem', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: '800', color: '#af1daa' }}>+91</span>
                      <span style={{ fontSize: '0.75rem', fontWeight: '800', color: '#64748B', letterSpacing: '1px' }}>MIEMBROS</span>
                    </div>
                    <div className="card-hover" style={{ backgroundColor: '#f4f4f4', padding: '1rem 1.5rem', borderRadius: '12px', border: '1px solid #e6affc', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: '2rem', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: '800', color: '#af1daa' }}>+10</span>
                      <span style={{ fontSize: '0.75rem', fontWeight: '800', color: '#64748B', letterSpacing: '1px', textAlign: 'right' }}>BENEFICIOS EXCLUSIVOS</span>
                    </div>
                    <div className="card-hover" style={{ backgroundColor: '#f4f4f4', padding: '1rem 1.5rem', borderRadius: '12px', border: '1px solid #e6affc', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: '2rem', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: '800', color: '#af1daa' }}>+5</span>
                      <span style={{ fontSize: '0.75rem', fontWeight: '800', color: '#64748B', letterSpacing: '1px', textAlign: 'right' }}>EVENTOS AL AÑO</span>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* MODAL VISUALIZADOR DE MIEMBRO (RESPONSIVO MÓVIL Y DESKTOP) */}
        {selectedMember && (
          <div style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(15, 23, 42, 0.8)',
            backdropFilter: 'blur(6px)',
            zIndex: 100,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1rem'
          }}>
            <div className="fade-in member-modal-card" style={{
              backgroundColor: '#FFFFFF',
              borderRadius: '12px',
              maxWidth: '960px',
              width: '100%',
              maxHeight: '90vh',
              overflowY: 'auto',
              position: 'relative',
              boxShadow: '0 25px 50px -12px rgba(0,0,0,0.35)'
            }}>
              {/* BOTÓN CERRAR ESQUINA DERECHA */}
              <button 
                onClick={() => setSelectedMember(null)}
                aria-label="Cerrar modal de socia"
                style={{
                  position: 'absolute',
                  top: '1rem',
                  right: '1rem',
                  background: '#0A1128',
                  border: '1px solid rgba(255,255,255,0.2)',
                  borderRadius: '50%',
                  width: '38px',
                  height: '38px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#FFFFFF',
                  cursor: 'pointer',
                  zIndex: 20,
                  boxShadow: '0 4px 14px rgba(0,0,0,0.3)'
                }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'block' }}>
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </button>

              <div className="member-modal-grid">
                {/* COLUMNA IZQUIERDA: FOTO */}
                <div className="member-modal-photo-container">
                  <img 
                    src={selectedMember.photo} 
                    alt={selectedMember.name}
                    className="member-modal-photo"
                    style={{ objectPosition: parseImageMeta(selectedMember.photo, { x: 50, y: 15 }).objectPosition }}
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.backgroundColor = '#CBD5E1';
                    }}
                  />
                </div>

                {/* COLUMNA DERECHA: INFORMACIÓN DETALLADA */}
                <div className="member-modal-info">
                  <div>
                    {/* NOMBRE DEL MIEMBRO */}
                    <h2 style={{ fontSize: '2.1rem', fontFamily: "'Montserrat', sans-serif", color: '#1E1B4B', fontWeight: '700', marginBottom: '0.75rem', lineHeight: '1.2' }}>
                      {selectedMember.name.toLowerCase().replace(/\b\w/g, c => c.toUpperCase())}
                    </h2>

                    {/* BADGES ROL Y LINKEDIN */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
                      {selectedMember.isFoundingMember && (
                        <span style={{ 
                          background: 'linear-gradient(135deg, #0F172A 0%, #1E293B 50%, #334155 100%)', 
                          color: '#F8FAFC', 
                          border: '1px solid #94A3B8',
                          padding: '0.35rem 1rem', 
                          fontSize: '0.75rem', 
                          fontWeight: '800', 
                          borderRadius: '9999px',
                          letterSpacing: '0.6px',
                          textTransform: 'uppercase',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.4rem',
                          boxShadow: '0 4px 12px rgba(15, 23, 42, 0.25)'
                        }}>
                          <Award size={14} style={{ color: '#E2E8F0' }} />
                          <span style={{ 
                            background: 'linear-gradient(135deg, #FFFFFF 0%, #E2E8F0 60%, #94A3B8 100%)', 
                            WebkitBackgroundClip: 'text', 
                            WebkitTextFillColor: 'transparent',
                            fontWeight: '900'
                          }}>
                            Socia Fundadora VIP
                          </span>
                        </span>
                      )}
                      <span style={{ 
                        backgroundColor: '#f4f4f4', 
                        color: '#af1daa', 
                        border: '1px solid #e6affc',
                        padding: '0.35rem 1rem', 
                        fontSize: '0.78rem', 
                        fontWeight: '800',
                        borderRadius: '9999px',
                        letterSpacing: '0.5px'
                      }}>
                        {selectedMember.role}
                      </span>

                      {selectedMember.linkedin && (
                        <a 
                          href={selectedMember.linkedin} 
                          target="_blank" 
                          rel="noreferrer"
                          title="Perfil en LinkedIn"
                          style={{ 
                            backgroundColor: '#0077B5',
                            color: '#FFFFFF', 
                            padding: '0.35rem 0.75rem', 
                            borderRadius: '6px', 
                            display: 'inline-flex', 
                            alignItems: 'center', 
                            gap: '0.35rem',
                            justifyContent: 'center',
                            textDecoration: 'none',
                            fontWeight: '800',
                            fontSize: '0.78rem',
                            boxShadow: '0 2px 8px rgba(0, 119, 181, 0.35)'
                          }}
                        >
                          in
                        </a>
                      )}
                    </div>

                    {/* DESCRIPCIÓN */}
                    <div style={{ marginBottom: '1.5rem' }}>
                      <span style={{ 
                        color: '#af1daa', 
                        fontSize: '0.75rem', 
                        fontWeight: '700', 
                        letterSpacing: '0.5px', 
                        textTransform: 'uppercase',
                        display: 'block',
                        marginBottom: '0.5rem',
                        borderBottom: '1px solid #e6affc',
                        paddingBottom: '0.4rem'
                      }}>
                        DESCRIPCIÓN
                      </span>

                      <p style={{ color: '#475569', fontSize: '0.9rem', lineHeight: '1.7', textAlign: 'justify', margin: 0 }}>
                        {selectedMember.complianceExperience || `Experta en marcos regulatorios financieros con más de 15 años de trayectoria en el sector de Compliance y Auditoría Interna. Su trayectoria se ha centrado en el desarrollo de marcos de Buen Gobierno Corporativo y Gestión de Riesgos Empresariales.`}
                      </p>
                    </div>

                    {/* ÁREAS DE ESPECIALIDAD */}
                    <div style={{ marginBottom: '1.75rem' }}>
                      <span style={{ color: '#1E1B4B', fontSize: '0.75rem', fontWeight: '700', letterSpacing: '0.5px', textTransform: 'uppercase', display: 'block', marginBottom: '0.6rem' }}>
                        ÁREAS DE ESPECIALIDAD
                      </span>

                      <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                        {(selectedMember.tags || ['Compliance Penal', 'Gobierno Corporativo', 'ISO 37001', 'Ética Corporativa', 'Gestión de Riesgos']).map((tag, tIdx) => (
                          <span 
                            key={tIdx} 
                            onClick={() => { setSelectedTag(tag); setSelectedMember(null); }}
                            style={{ 
                              backgroundColor: '#1E293B', 
                              color: '#FFFFFF', 
                              padding: '0.35rem 0.75rem', 
                              fontSize: '0.72rem', 
                              fontWeight: '600', 
                              borderRadius: '4px',
                              cursor: 'pointer',
                              transition: 'all 0.2s ease'
                            }}
                            title={`Filtrar afiliadas por ${tag}`}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* BOTONES INFERIORES */}
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid #F1F5F9', paddingTop: '1.25rem', flexWrap: 'wrap', gap: '0.75rem' }}>
                    <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                      <button 
                        onClick={() => showAdminToast('Solicitud de contacto', `Iniciando contacto directo con ${selectedMember.name}.`, 'success')}
                        style={{ 
                          backgroundColor: '#af1daa', 
                          color: '#FFFFFF', 
                          border: 'none', 
                          padding: '0.65rem 1.5rem', 
                          fontWeight: '700', 
                          fontSize: '0.8rem',
                          cursor: 'pointer',
                          borderRadius: '6px',
                          boxShadow: '0 4px 14px rgba(175, 29, 170, 0.3)'
                        }}
                      >
                        Contactar
                      </button>
                      <button 
                        onClick={() => {
                          const targetAnuncio = getAnuncioForMember(selectedMember);
                          setSelectedMember(null);
                          setActiveTab('opentowork');
                          if (targetAnuncio) {
                            setSelectedAnuncio(targetAnuncio);
                          }
                          setTimeout(() => {
                            const el = document.getElementById('anuncios-grid');
                            if (el) el.scrollIntoView({ behavior: 'smooth' });
                          }, 100);
                        }}
                        style={{ 
                          backgroundColor: '#FFFFFF', 
                          color: '#af1daa', 
                          border: '1.5px solid #af1daa', 
                          padding: '0.65rem 1.25rem', 
                          fontWeight: '700', 
                          fontSize: '0.8rem',
                          cursor: 'pointer',
                          borderRadius: '6px',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.4rem',
                          boxShadow: '0 2px 8px rgba(175, 29, 170, 0.15)',
                          transition: 'all 0.2s ease'
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(175, 29, 170, 0.08)'}
                        onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#FFFFFF'}
                        title="Ver anuncio en Open to Work"
                      >
                        <Briefcase size={15} /> Open to Work (Servicios)
                      </button>
                    </div>
                  </div>

                </div>
              </div>
            </div>
          </div>
        )}
        {/* ---------------------------------------------------- */}
        {activeTab === 'contenido' && (
          selectedArticle ? (
            /* VISTA DE DETALLE INDIVIDUAL DE UN ARTÍCULO (MAQUETA DETALLE) */
            <div className="fade-in" style={{ backgroundColor: '#FAFAFC', minHeight: '100vh', paddingBottom: '4rem' }}>
              
              {/* HERO CABECERA DEL ARTÍCULO CON BREADCRUMB, TÍTULO Y META AUTOR */}
              <section style={{ 
                position: 'relative', 
                minHeight: '480px',
                backgroundColor: '#0A1128', 
                display: 'flex', 
                alignItems: 'center',
                color: '#FFFFFF',
                overflow: 'hidden'
              }}>
                <img 
                  src={selectedArticle.image || "/Fotos/Imagen para Inicio - Eventos 04.webp"} 
                  alt={selectedArticle.title} 
                  style={{
                    position: 'absolute',
                    inset: 0,
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: parseImageMeta(selectedArticle.image).objectPosition,
                    filter: 'brightness(0.35)'
                  }}
                  onError={(e) => { (e.target as HTMLImageElement).style.backgroundColor='#CBD5E1'; }}
                />
                <div style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(to top, rgba(10,17,40,0.92) 0%, rgba(10,17,40,0.4) 100%)'
                }} />

                <div style={{ position: 'relative', zIndex: 2, maxWidth: '1100px', margin: '0 auto', padding: '4rem 1.5rem', width: '100%' }}>
                  
                  {/* BREADCRUMBS Y BOTÓN VOLVER */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.78rem', color: 'rgba(255,255,255,0.75)', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '1.5rem' }}>
                    <span onClick={() => setSelectedArticle(null)} style={{ cursor: 'pointer' }}>INICIO</span>
                    <span>&gt;</span>
                    <span onClick={() => setSelectedArticle(null)} style={{ cursor: 'pointer' }}>ARTÍCULOS</span>
                    <span>&gt;</span>
                    <span style={{ color: '#FFFFFF', fontWeight: '700' }}>{selectedArticle.category}</span>
                  </div>

                  {/* TÍTULO PRINCIPAL DEL ARTÍCULO */}
                  <h1 style={{ 
                    color: '#FFFFFF', 
                    fontSize: '2.8rem', 
                    fontFamily: "'Montserrat', sans-serif", 
                    fontWeight: '700', 
                    lineHeight: '1.2', 
                    marginBottom: '2rem',
                    maxWidth: '920px' 
                  }}>
                    {selectedArticle.title}
                  </h1>

                  {/* META AUTOR Y CATEGORÍA */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', flexWrap: 'wrap' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      {(() => {
                        const authorMember = membersList.find(m => 
                          (selectedArticle.author && m.name && (
                            selectedArticle.author.toLowerCase().includes(m.name.split(' ')[0].toLowerCase()) ||
                            m.name.toLowerCase().includes(selectedArticle.author.toLowerCase())
                          ))
                        );
                        const authorPhoto = selectedArticle.authorPhoto || authorMember?.photo || "/Fotos/Miembros/ADRIANA PATRICIA GOMEZ BARAJAS.webp";
                        return (
                          <div style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: '#CBD5E1', overflow: 'hidden', border: '2px solid rgba(255,255,255,0.9)', boxShadow: '0 2px 8px rgba(0,0,0,0.2)' }}>
                            <img 
                              src={authorPhoto} 
                              alt={selectedArticle.author} 
                              style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top center' }}
                              onError={(e) => { (e.target as HTMLImageElement).src='/Fotos/Miembros/ADRIANA PATRICIA GOMEZ BARAJAS.webp'; }}
                            />
                          </div>
                        );
                      })()}
                      <div>
                        <span style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.65)', fontWeight: '700', letterSpacing: '1px', textTransform: 'uppercase', display: 'block' }}>
                          AUTOR
                        </span>
                        <span style={{ fontSize: '0.9rem', color: '#FFFFFF', fontWeight: '700' }}>
                          {selectedArticle.author}
                        </span>
                      </div>
                    </div>

                    <span style={{ 
                      backgroundColor: 'rgba(255, 255, 255, 0.95)', 
                      color: '#4A148C', 
                      padding: '0.35rem 0.85rem', 
                      fontSize: '0.72rem', 
                      fontWeight: '800', 
                      letterSpacing: '1px', 
                      borderRadius: '4px',
                      textTransform: 'uppercase'
                    }}>
                      {selectedArticle.category}
                    </span>

                    <span style={{ color: 'rgba(255, 255, 255, 0.8)', fontSize: '0.85rem', fontWeight: '600' }}>
                      {selectedArticle.date}
                    </span>
                  </div>

                </div>
              </section>

              {/* SECCIÓN CUERPO DE ARTÍCULO Y SIDEBAR EN 2 COLUMNAS */}
              <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '3.5rem 1.5rem' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: '3.5rem' }}>
                  
                  {/* COLUMNA IZQUIERDA: CONTENIDO COMPLETO DEL ARTÍCULO */}
                  <div style={{ backgroundColor: '#FFFFFF', padding: '2.5rem', borderRadius: '16px', border: '1px solid #F1F5F9', boxShadow: '0 4px 20px rgba(0,0,0,0.02)' }}>
                    
                    {/* PORTADA DESTACADA EN SU FORMATO Y ENCUADRE ELEGIDO (HORIZONTAL / VERTICAL / CUADRADA) */}
                    {selectedArticle.image && (() => {
                      const cMeta = parseImageMeta(selectedArticle.image, { x: 50, y: 50 }, 'horizontal');
                      return (
                        <div style={{
                          width: '100%',
                          maxWidth: cMeta.format === 'vertical' ? '400px' : cMeta.format === 'cuadrada' ? '440px' : '100%',
                          aspectRatio: cMeta.format === 'vertical' ? '4 / 5' : cMeta.format === 'cuadrada' ? '1 / 1' : '16 / 9',
                          margin: cMeta.format === 'horizontal' ? '0 0 2rem 0' : '0 auto 2rem auto',
                          borderRadius: '12px',
                          overflow: 'hidden',
                          backgroundColor: '#F1F5F9',
                          boxShadow: '0 8px 24px rgba(15, 23, 42, 0.08)'
                        }}>
                          <img
                            src={selectedArticle.image}
                            alt={selectedArticle.title}
                            style={{
                              width: '100%',
                              height: '100%',
                              objectFit: 'cover',
                              objectPosition: cMeta.objectPosition,
                              display: 'block'
                            }}
                          />
                        </div>
                      );
                    })()}

                    {/* RENDERIZADOR DINÁMICO DE BLOQUES MODULARES EN SU ORDEN EXACTO */}
                    {(() => {
                      const blocks = getArticleBlocks(selectedArticle);
                      let firstParagraphRendered = false;

                      return (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', marginBottom: '2.5rem' }}>
                          {blocks.map((block, bIdx) => {
                            if (block.type === 'paragraph') {
                              const text = block.text || '';
                              if (!text.trim()) return null;
                              
                              const isFirstP = !firstParagraphRendered;
                              if (isFirstP) firstParagraphRendered = true;

                              if (isFirstP) {
                                return (
                                  <div key={block.id || bIdx}>
                                    <p style={{ color: '#334155', fontSize: '1rem', lineHeight: '1.8', margin: 0, textAlign: 'justify' }}>
                                      <span style={{ 
                                        float: 'left', 
                                        fontSize: '3.6rem', 
                                        lineHeight: '0.8', 
                                        fontWeight: '800', 
                                        fontFamily: "'Montserrat', sans-serif", 
                                        color: '#1E1B4B', 
                                        marginRight: '0.75rem',
                                        paddingTop: '0.2rem'
                                      }}>
                                        {text.trim().charAt(0)}
                                      </span>
                                      {text.trim().slice(1)}
                                    </p>
                                  </div>
                                );
                              }

                              return (
                                <p key={block.id || bIdx} style={{ color: '#334155', fontSize: '1rem', lineHeight: '1.8', margin: 0, textAlign: 'justify' }}>
                                  {text}
                                </p>
                              );
                            }

                            if (block.type === 'quote') {
                              const qText = block.text || '';
                              if (!qText.trim()) return null;
                              return (
                                <div key={block.id || bIdx} style={{ 
                                  backgroundColor: '#FDF4FF', 
                                  borderLeft: '4px solid #af1daa', 
                                  borderRadius: '0 12px 12px 0', 
                                  padding: '1.75rem 2rem', 
                                  position: 'relative'
                                }}>
                                  <p style={{ color: '#7B1FA2', fontFamily: "'Montserrat', sans-serif", fontStyle: 'italic', fontSize: '1.15rem', lineHeight: '1.6', margin: 0, fontWeight: '600' }}>
                                    "{qText}"
                                  </p>
                                  <span style={{ position: 'absolute', right: '1.25rem', bottom: '0.5rem', fontSize: '3.5rem', color: 'rgba(175, 29, 170, 0.25)', fontFamily: "'Montserrat', sans-serif", lineHeight: 1, pointerEvents: 'none' }}>
                                    ””
                                  </span>
                                </div>
                              );
                            }

                            if (block.type === 'cards') {
                              return (
                                <div key={block.id || bIdx} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.25rem' }}>
                                  {(block.card1Title || block.card1Text) && (
                                    <div style={{ backgroundColor: '#FAF5FF', borderLeft: '4px solid #af1daa', padding: '1.5rem', borderRadius: '6px', borderTop: '1px solid #E2E8F0', borderRight: '1px solid #E2E8F0', borderBottom: '1px solid #E2E8F0' }}>
                                      <h4 style={{ fontSize: '1.05rem', fontWeight: '700', color: '#1E1B4B', marginBottom: '0.5rem' }}>
                                        {block.card1Title}
                                      </h4>
                                      <p style={{ fontSize: '0.9rem', color: '#64748B', lineHeight: '1.6', margin: 0 }}>
                                        {block.card1Text || ''}
                                      </p>
                                    </div>
                                  )}
                                  {(block.card2Title || block.card2Text) && (
                                    <div style={{ backgroundColor: '#FAF5FF', borderLeft: '4px solid #af1daa', padding: '1.5rem', borderRadius: '6px', borderTop: '1px solid #E2E8F0', borderRight: '1px solid #E2E8F0', borderBottom: '1px solid #E2E8F0' }}>
                                      <h4 style={{ fontSize: '1.05rem', fontWeight: '700', color: '#1E1B4B', marginBottom: '0.5rem' }}>
                                        {block.card2Title}
                                      </h4>
                                      <p style={{ fontSize: '0.9rem', color: '#64748B', lineHeight: '1.6', margin: 0 }}>
                                        {block.card2Text || ''}
                                      </p>
                                    </div>
                                  )}
                                </div>
                              );
                            }

                            if (block.type === 'heading') {
                              return (
                                <div key={block.id || bIdx}>
                                  <h2 style={{ fontSize: '1.45rem', fontFamily: "'Montserrat', sans-serif", fontWeight: '800', color: '#1E1B4B', margin: '0 0 0.5rem 0' }}>
                                    {block.text}
                                  </h2>
                                </div>
                              );
                            }

                            if (block.type === 'list') {
                              return (
                                <div key={block.id || bIdx} style={{ backgroundColor: '#FAF8FC', padding: '1.5rem 2rem', borderRadius: '8px', borderLeft: '3px solid #af1daa' }}>
                                  <ul style={{ margin: 0, paddingLeft: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                                    {(block.items || []).map((it, itIdx) => (
                                      <li key={itIdx} style={{ color: '#334155', fontSize: '0.95rem', lineHeight: '1.6' }}>
                                        {it}
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              );
                            }

                            if (block.type === 'image') {
                              return (
                                <div key={block.id || bIdx} style={{ margin: '0.5rem 0' }}>
                                  <img 
                                    src={block.imageUrl} 
                                    alt={block.imageCaption || "Imagen del artículo"} 
                                    style={{ width: '100%', maxHeight: '420px', objectFit: 'cover', borderRadius: '8px' }} 
                                  />
                                  {block.imageCaption && (
                                    <p style={{ color: '#64748B', fontSize: '0.8rem', textAlign: 'center', marginTop: '0.5rem', fontStyle: 'italic' }}>
                                      {block.imageCaption}
                                    </p>
                                  )}
                                </div>
                              );
                            }

                            return null;
                          })}
                        </div>
                      );
                    })()}

                    {/* TAGS DINÁMICOS DEL ARTÍCULO */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', paddingTop: '1.5rem', borderTop: '1px solid #F1F5F9', marginBottom: '2rem' }}>
                      <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                        {(selectedArticle.categories && selectedArticle.categories.length > 0 ? selectedArticle.categories : [selectedArticle.category]).map((tag, tIdx) => (
                          <span key={tIdx} style={{ backgroundColor: '#f4f4f4', color: '#af1daa', fontSize: '0.68rem', fontWeight: '700', padding: '0.3rem 0.65rem', borderRadius: '4px' }}>
                            # {tag.toUpperCase()}
                          </span>
                        ))}
                      </div>

                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
                        <span style={{ fontSize: '0.78rem', fontWeight: '800', color: '#64748B', letterSpacing: '0.8px', marginRight: '0.2rem' }}>COMPARTIR:</span>
                        
                        <a 
                          className="share-btn"
                          href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(window.location.href)}`}
                          target="_blank"
                          rel="noreferrer"
                          style={{ backgroundColor: '#0077B5' }}
                          title="Compartir en LinkedIn"
                        >
                          <LinkedinIcon size={14} />
                          <span>LinkedIn</span>
                        </a>

                        <a 
                          className="share-btn"
                          href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(selectedArticle.title)}&url=${encodeURIComponent(window.location.href)}`}
                          target="_blank"
                          rel="noreferrer"
                          style={{ backgroundColor: '#000000' }}
                          title="Compartir en X (Twitter)"
                        >
                          <TwitterIcon size={14} />
                          <span>X</span>
                        </a>

                        <a 
                          className="share-btn"
                          href={`https://api.whatsapp.com/send?text=${encodeURIComponent(selectedArticle.title + ' ' + window.location.href)}`}
                          target="_blank"
                          rel="noreferrer"
                          style={{ backgroundColor: '#25D366' }}
                          title="Compartir en WhatsApp"
                        >
                          <WhatsappIcon size={14} />
                          <span>WhatsApp</span>
                        </a>

                        <a 
                          className="share-btn"
                          href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`}
                          target="_blank"
                          rel="noreferrer"
                          style={{ backgroundColor: '#1877F2' }}
                          title="Compartir en Facebook"
                        >
                          <FacebookIcon size={14} />
                          <span>Facebook</span>
                        </a>

                        <button 
                          className="share-btn"
                          onClick={() => {
                            navigator.clipboard.writeText(window.location.href);
                            showAdminToast('¡Enlace copiado!', 'El enlace del artículo fue copiado al portapapeles.', 'success');
                          }}
                          style={{ backgroundColor: '#af1daa' }}
                          title="Copiar Enlace"
                        >
                          <Share2 size={14} />
                          <span>Copiar Link</span>
                        </button>
                      </div>
                    </div>

                    {/* BARRA DE NAVEGACIÓN ANTERIOR / SIGUIENTE ARTÍCULO */}
                    {(() => {
                      const currentIdx = articlesList.findIndex(a => a.id === selectedArticle.id);
                      const prevArt = currentIdx > 0 ? articlesList[currentIdx - 1] : null;
                      const nextArt = currentIdx >= 0 && currentIdx < articlesList.length - 1 ? articlesList[currentIdx + 1] : null;

                      return (
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', paddingTop: '1.5rem', borderTop: '1px solid #F1F5F9' }}>
                          {/* BOTÓN ANTERIOR */}
                          <div 
                            onClick={() => { if (prevArt) openArticleDetail(prevArt); }}
                            style={{ 
                              backgroundColor: '#f4f4f4', 
                              padding: '1rem 1.25rem', 
                              borderRadius: '12px', 
                              border: '1.5px solid #e6affc', 
                              cursor: prevArt ? 'pointer' : 'not-allowed',
                              opacity: prevArt ? 1 : 0.65,
                              transition: 'all 0.2s ease'
                            }}
                          >
                            <span style={{ fontSize: '0.68rem', fontWeight: '800', color: '#af1daa', letterSpacing: '0.5px', display: 'flex', alignItems: 'center', gap: '0.3rem', marginBottom: '0.25rem' }}>
                              <ArrowLeft size={13} /> ANTERIOR
                            </span>
                            <span style={{ fontSize: '0.85rem', fontWeight: '700', color: prevArt ? '#1E1B4B' : '#64748B', display: 'block', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                              {prevArt ? prevArt.title : 'Próximamente más entradas'}
                            </span>
                          </div>

                          {/* BOTÓN SIGUIENTE */}
                          <div 
                            onClick={() => { if (nextArt) openArticleDetail(nextArt); }}
                            style={{ 
                              backgroundColor: '#f4f4f4', 
                              padding: '1rem 1.25rem', 
                              borderRadius: '12px', 
                              border: '1.5px solid #e6affc', 
                              cursor: nextArt ? 'pointer' : 'not-allowed',
                              opacity: nextArt ? 1 : 0.65,
                              textAlign: 'right',
                              transition: 'all 0.2s ease'
                            }}
                          >
                            <span style={{ fontSize: '0.68rem', fontWeight: '800', color: '#af1daa', letterSpacing: '0.5px', display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '0.3rem', marginBottom: '0.25rem' }}>
                              SIGUIENTE <ArrowRight size={13} />
                            </span>
                            <span style={{ fontSize: '0.85rem', fontWeight: '700', color: nextArt ? '#1E1B4B' : '#64748B', display: 'block', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                              {nextArt ? nextArt.title : 'Próximamente más entradas'}
                            </span>
                          </div>
                        </div>
                      );
                    })()}

                  </div>

                  {/* COLUMNA DERECHA: SIDEBAR DE DETALLE DE ARTÍCULO */}
                  <aside style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                    
                    {/* WIDGET 1: BUSCAR ARTÍCULO */}
                    <div style={{ backgroundColor: '#FFFFFF', padding: '1.5rem', borderRadius: '12px', border: '1px solid #F1F5F9' }}>
                      <h3 style={{ fontSize: '1rem', fontFamily: "'Montserrat', sans-serif", fontWeight: '700', color: '#1E1B4B', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                        BUSCAR ARTÍCULO
                      </h3>
                      <div style={{ display: 'flex', alignItems: 'center', backgroundColor: '#f4f4f4', border: '1px solid #e6affc', borderRadius: '6px', padding: '0.5rem 0.85rem' }}>
                        <input 
                          type="text" 
                          placeholder="¿Qué estás buscando?" 
                          style={{ border: 'none', outline: 'none', background: 'transparent', width: '100%', fontSize: '0.85rem', color: '#1E1B4B' }}
                        />
                        <Search size={16} style={{ color: '#af1daa' }} />
                      </div>
                    </div>

                    {/* WIDGET 2: ARTÍCULOS RELACIONADOS */}
                    <div style={{ backgroundColor: '#FFFFFF', padding: '1.5rem', borderRadius: '12px', border: '1px solid #F1F5F9' }}>
                      <h3 style={{ fontSize: '1rem', fontFamily: "'Montserrat', sans-serif", fontWeight: '700', color: '#1E1B4B', marginBottom: '1.25rem', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                        ARTÍCULOS RELACIONADOS
                      </h3>

                      {articlesList.filter(a => a.id !== selectedArticle.id).length > 0 ? (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                          {articlesList.filter(a => a.id !== selectedArticle.id).map((rel, rIdx) => (
                            <div 
                              key={rIdx} 
                              onClick={() => openArticleDetail(rel)}
                              style={{ display: 'flex', gap: '0.85rem', alignItems: 'center', cursor: 'pointer' }}
                            >
                              <div style={{ width: '54px', height: '54px', borderRadius: '6px', overflow: 'hidden', backgroundColor: '#CBD5E1', flexShrink: 0 }}>
                                <img 
                                  src={rel.image} 
                                  alt={rel.title} 
                                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                  onError={(e) => { (e.target as HTMLImageElement).style.backgroundColor='#CBD5E1'; }}
                                />
                              </div>
                              <div>
                                <h4 style={{ fontSize: '0.82rem', fontWeight: '700', color: '#1E1B4B', lineHeight: '1.3', marginBottom: '0.2rem' }}>
                                  {rel.title}
                                </h4>
                                <span style={{ fontSize: '0.7rem', color: '#94A3B8' }}>{rel.date}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p style={{ color: '#64748B', fontSize: '0.85rem', margin: 0, fontStyle: 'italic' }}>
                          Próximamente más artículos en esta sección.
                        </p>
                      )}
                    </div>

                    {/* WIDGET 3: CATEGORÍAS (CAJA PÚRPURA OSCURA SEGÚN MAQUETA) */}
                    <div style={{ backgroundColor: '#af1daa', color: '#FFFFFF', padding: '1.75rem', borderRadius: '12px', boxShadow: '0 8px 20px rgba(175,29,170,0.15)' }}>
                      <h3 style={{ fontSize: '1rem', fontFamily: "'Montserrat', sans-serif", fontWeight: '700', color: '#FFFFFF', marginBottom: '1.25rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
                        CATEGORÍAS
                      </h3>

                      <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                        {[
                          { name: 'Gobernanza', count: 12 },
                          { name: 'Gestión de Riesgos', count: '05' },
                          { name: 'Ética Corporativa', count: 24 },
                          { name: 'Derecho Penal', count: '05' }
                        ].map((cat, cIdx) => (
                          <li 
                            key={cIdx}
                            onClick={() => {
                              setSelectedArticleCategory(cat.name);
                              setSelectedArticle(null);
                            }}
                            style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.85rem', cursor: 'pointer', borderBottom: '1px solid rgba(255,255,255,0.15)', paddingBottom: '0.5rem' }}
                          >
                            <span style={{ color: 'rgba(255,255,255,0.9)', fontWeight: '600' }}>{cat.name}</span>
                            <span style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.65)' }}>({cat.count})</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                  </aside>

                </div>
              </div>

            </div>
          ) : (
            /* CATÁLOGO DE PUBLICACIONES (MAQUETA LISTA) */
            <div className="fade-in" style={{ backgroundColor: '#FAFAFC', minHeight: '100vh', paddingBottom: '4rem' }}>
              
              {/* HERO SECTION DE CONTENIDO */}
              <section style={{ 
                position: 'relative', 
                height: 'calc(100vh - 75px)', 
                minHeight: '550px',
                backgroundColor: '#0A1128', 
                display: 'flex', 
                alignItems: 'center',
                justifyContent: 'center',
                color: '#FFFFFF',
                overflow: 'hidden'
              }}>
                <img 
                  src="/Fotos/Imagen para Inicio - Eventos 04.webp" 
                  alt="Fondo Contenido WIC" 
                  style={{
                    position: 'absolute',
                    inset: 0,
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    filter: 'brightness(0.4)'
                  }}
                />
                <div style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(to top, rgba(10,17,40,0.85) 0%, transparent 70%)'
                }} />

                <div style={{ position: 'relative', zIndex: 2, textAlign: 'center', padding: '0 1.5rem', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                  <span className="anim-fade-up anim-d1" style={{ 
                    backgroundColor: 'rgba(230, 175, 252, 0.18)', 
                    color: '#e6affc', 
                    border: '1px solid rgba(230, 175, 252, 0.4)',
                    backdropFilter: 'blur(6px)',
                    padding: '0.45rem 1.4rem', 
                    borderRadius: '9999px', 
                    fontSize: '0.78rem', 
                    fontWeight: '800', 
                    marginBottom: '1.25rem',
                    letterSpacing: '2px',
                    textTransform: 'uppercase',
                    display: 'inline-block',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
                  }}>
                    COMPLIANCE Y BUEN GOBIERNO CORPORATIVO
                  </span>
                  <h1 className="anim-fade-up anim-d2" style={{ color: '#FFFFFF', fontSize: 'clamp(2.2rem, 3.8vw, 3.4rem)', fontWeight: '800', marginBottom: '1.25rem', maxWidth: '1100px', width: '100%', lineHeight: '1.15' }}>
                    Compliance y buen gobierno corporativo
                  </h1>
                  <p className="anim-fade-up anim-d3" style={{ color: '#F1F5F9', fontSize: '1.2rem', maxWidth: '720px', lineHeight: '1.7', margin: '0 auto' }}>
                    Artículos especializados, análisis normativos, gestión de riesgos y reflexiones sobre buen gobierno corporativo e integridad empresarial.
                  </p>
                </div>
              </section>

              {/* SECCIÓN PRINCIPAL DE CATÁLOGO CON CONTENEDOR RESPONSIVO */}
              <div className="contenido-catalog-container">
                
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '3rem' }}>
                  
                  {/* COLUMNA IZQUIERDA: BARRA DE BÚSQUEDA Y ARTÍCULOS EN FILAS */}
                  <div style={{ minWidth: 0 }}>

                    {/* BARRA DE BÚSQUEDA MODERNA (RESPONSIVA SIN DESBORDAMIENTO) */}
                    <div style={{ 
                      display: 'flex', 
                      alignItems: 'center',
                      marginBottom: '1.25rem', 
                      backgroundColor: '#FFFFFF',
                      borderRadius: '12px', 
                      padding: '0.35rem 0.35rem 0.35rem 0.85rem',
                      border: '1.5px solid #E2E8F0',
                      boxShadow: '0 4px 14px rgba(0,0,0,0.04)',
                      transition: 'all 0.2s ease',
                      width: '100%',
                      boxSizing: 'border-box'
                    }}>
                      <Search size={18} style={{ color: '#af1daa', marginRight: '0.5rem', flexShrink: 0 }} />
                      <input 
                        type="text" 
                        placeholder="Busca una publicación o tema..."
                        value={searchArticle}
                        onChange={(e) => setSearchArticle(e.target.value)}
                        style={{ 
                          flex: 1, 
                          padding: '0.5rem 0', 
                          border: 'none', 
                          outline: 'none', 
                          fontSize: '0.85rem',
                          color: '#1E1B4B',
                          backgroundColor: 'transparent',
                          minWidth: 0
                        }}
                      />
                      {searchArticle && (
                        <button 
                          onClick={() => setSearchArticle('')}
                          style={{ background: 'none', border: 'none', color: '#94A3B8', padding: '0.25rem 0.4rem', cursor: 'pointer', display: 'flex', alignItems: 'center', flexShrink: 0 }}
                          title="Limpiar búsqueda"
                        >
                          <X size={16} />
                        </button>
                      )}
                      <button 
                        onClick={() => {}}
                        style={{ 
                          backgroundColor: '#af1daa', 
                          color: '#FFFFFF', 
                          border: 'none', 
                          padding: '0.55rem 1rem', 
                          fontSize: '0.78rem', 
                          fontWeight: '700', 
                          letterSpacing: '0.5px', 
                          cursor: 'pointer',
                          borderRadius: '8px',
                          flexShrink: 0,
                          marginLeft: '0.35rem'
                        }}
                      >
                        BUSCAR
                      </button>
                    </div>

                    {/* COMPONENTE DESPLEGABLE PERSONALIZADO DE ÁREAS (CUSTOM REACT UI DROPDOWN - NO ES SELECT NATIVO DEL NAVEGADOR) */}
                    <div className="mobile-areas-select-container" style={{ position: 'relative', width: '100%', marginBottom: '1.75rem' }}>
                      <label style={{ fontSize: '0.75rem', fontWeight: '800', color: '#af1daa', textTransform: 'uppercase', letterSpacing: '0.8px', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                        <Filter size={14} /> FILTRAR POR ÁREA DE INTERÉS:
                      </label>

                      {/* BOTÓN DESPLEGABLE PERSONALIZADO */}
                      <button
                        type="button"
                        onClick={() => setIsMobileAreaDropdownOpen(!isMobileAreaDropdownOpen)}
                        style={{
                          width: '100%',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          backgroundColor: '#FFFFFF',
                          border: isMobileAreaDropdownOpen ? '2px solid #af1daa' : '1.5px solid #e6affc',
                          borderRadius: isMobileAreaDropdownOpen ? '12px 12px 0 0' : '12px',
                          padding: '0.85rem 1.15rem',
                          cursor: 'pointer',
                          boxShadow: '0 4px 12px rgba(175, 29, 170,0.06)',
                          transition: 'all 0.2s ease',
                          boxSizing: 'border-box'
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', overflow: 'hidden', minWidth: 0 }}>
                          <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#af1daa', flexShrink: 0 }}></span>
                          <span style={{ fontSize: '0.88rem', fontWeight: '700', color: '#1E1B4B', textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap' }}>
                            {selectedArticleCategory === 'Todas' ? 'Todas las Áreas' : selectedArticleCategory}
                          </span>
                        </div>
                        <ChevronDown 
                          size={18} 
                          style={{ 
                            color: '#af1daa', 
                            transition: 'transform 0.25s ease', 
                            transform: isMobileAreaDropdownOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                            flexShrink: 0 
                          }} 
                        />
                      </button>

                      {/* LISTADO DESPLEGABLE PERSONALIZADO (CUSTOM REACT POPUP CARD) */}
                      {isMobileAreaDropdownOpen && (
                        <div style={{
                          position: 'absolute',
                          top: '100%',
                          left: 0,
                          right: 0,
                          backgroundColor: '#FFFFFF',
                          border: '2px solid #af1daa',
                          borderTop: 'none',
                          borderRadius: '0 0 12px 12px',
                          boxShadow: '0 12px 28px rgba(10, 0, 30, 0.15)',
                          maxHeight: '280px',
                          overflowY: 'auto',
                          zIndex: 50,
                          padding: '0.4rem 0'
                        }}>
                          {[
                            'Todas',
                            'Compliance',
                            'Buen Gobierno Corporativo',
                            'Gestión de Riesgos',
                            'ESG',
                            'Anti-Corrupción',
                            'SAGRILAFT & PTEE',
                            'Ética e Integridad',
                            'Compliance Penal',
                            'Tax Compliance',
                            'Protección de Datos'
                          ].map((area) => {
                            const isSelected = selectedArticleCategory === area;
                            return (
                              <div
                                key={area}
                                onClick={() => {
                                  setSelectedArticleCategory(area);
                                  setIsMobileAreaDropdownOpen(false);
                                }}
                                style={{
                                  padding: '0.75rem 1.15rem',
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'space-between',
                                  backgroundColor: isSelected ? '#f4f4f4' : 'transparent',
                                  color: isSelected ? '#af1daa' : '#334155',
                                  fontWeight: isSelected ? '700' : '500',
                                  fontSize: '0.88rem',
                                  cursor: 'pointer',
                                  borderBottom: '1px solid #F8FAFC',
                                  transition: 'background-color 0.15s ease'
                                }}
                              >
                                <span>{area === 'Todas' ? 'Todas las Áreas' : area}</span>
                                {isSelected && <CheckCircle2 size={16} style={{ color: '#af1daa' }} />}
                              </div>
                            );
                          })}
                        </div>
                      )}

                      {/* CINTA HORIZONTAL DE PASTILLAS INTERACTIVAS (SWIPEABLE CHIPS) */}
                      <div className="mobile-category-chips" style={{ 
                        display: 'flex', 
                        gap: '0.5rem', 
                        overflowX: 'auto', 
                        paddingTop: '0.75rem',
                        paddingBottom: '0.4rem',
                        WebkitOverflowScrolling: 'touch',
                        scrollbarWidth: 'none',
                        width: '100%',
                        boxSizing: 'border-box'
                      }}>
                        {[
                          'Todas',
                          'Compliance',
                          'Buen Gobierno Corporativo',
                          'Gestión de Riesgos',
                          'ESG',
                          'Anti-Corrupción',
                          'SAGRILAFT & PTEE',
                          'Ética e Integridad',
                          'Compliance Penal',
                          'Tax Compliance',
                          'Protección de Datos'
                        ].map((area) => {
                          const isAct = selectedArticleCategory === area;
                          return (
                            <button
                              key={area}
                              onClick={() => {
                                setSelectedArticleCategory(area);
                                setIsMobileAreaDropdownOpen(false);
                              }}
                              style={{
                                backgroundColor: isAct ? '#af1daa' : '#FFFFFF',
                                color: isAct ? '#FFFFFF' : '#475569',
                                border: isAct ? '1px solid #af1daa' : '1px solid #E2E8F0',
                                padding: '0.4rem 0.85rem',
                                borderRadius: '9999px',
                                fontSize: '0.78rem',
                                fontWeight: isAct ? '700' : '500',
                                whiteSpace: 'nowrap',
                                cursor: 'pointer',
                                transition: 'all 0.2s ease',
                                boxShadow: isAct ? '0 2px 8px rgba(175, 29, 170,0.25)' : 'none',
                                flexShrink: 0
                              }}
                            >
                              {area}
                            </button>
                          );
                        })}
                      </div>

                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', marginBottom: '3rem' }}>
                      {(() => {
                        const normalize = (s: string) => (s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
                        const q = normalize(searchArticle);
                        const catQ = normalize(selectedArticleCategory);

                        const filtered = articlesList.filter(art => {
                          const matchText = !q || 
                            normalize(art.title).includes(q) || 
                            normalize(art.summary).includes(q) || 
                            normalize(art.author).includes(q) ||
                            (art.categories || []).some(c => normalize(c).includes(q));

                          const matchCat = selectedArticleCategory === 'Todas' || 
                            normalize(art.category) === catQ || 
                            (art.categories || []).some(c => normalize(c) === catQ);

                          return matchText && matchCat;
                        });

                        if (filtered.length === 0) {
                          return (
                            <div style={{ textAlign: 'center', padding: '3rem', backgroundColor: '#FFFFFF', borderRadius: '12px', border: '1px solid #E2E8F0' }}>
                              <BookOpen size={40} style={{ color: '#CBD5E1', marginBottom: '0.75rem' }} />
                              <h3 style={{ fontSize: '1.1rem', color: '#1E1B4B', fontWeight: '700', marginBottom: '0.4rem' }}>
                                No se encontraron publicaciones
                              </h3>
                              <p style={{ color: '#64748B', fontSize: '0.85rem', marginBottom: '1.25rem' }}>
                                No hay artículos que coincidan con la categoría o término buscado.
                              </p>
                              <button 
                                onClick={() => { setSearchArticle(''); setSelectedArticleCategory('Todas'); }}
                                style={{ backgroundColor: '#af1daa', color: '#FFF', border: 'none', padding: '0.5rem 1.25rem', fontSize: '0.8rem', borderRadius: '4px', fontWeight: '700' }}
                              >
                                Ver todas las publicaciones
                              </button>
                            </div>
                          );
                        }

                        return filtered.map((art) => (
                          <article 
                            key={art.id}
                            className="card-hover"
                            onClick={() => openArticleDetail(art)}
                            style={{ 
                              display: 'grid', 
                              gridTemplateColumns: '240px 1fr', 
                              gap: '1.75rem', 
                              backgroundColor: '#FFFFFF', 
                              borderRadius: '12px', 
                              padding: '1.25rem', 
                              border: '1px solid #F1F5F9',
                              boxShadow: '0 4px 15px rgba(0,0,0,0.02)',
                              alignItems: 'center',
                              cursor: 'pointer'
                            }}
                          >
                            <div style={{ width: '100%', height: '170px', borderRadius: '8px', overflow: 'hidden', backgroundColor: '#CBD5E1', flexShrink: 0 }}>
                              <img 
                                src={art.image || "/Fotos/Imagen para Inicio - Eventos 04.webp"} 
                                alt={art.title}
                                style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: parseImageMeta(art.image).objectPosition }}
                                onError={(e) => { (e.target as HTMLImageElement).style.backgroundColor = '#CBD5E1'; }}
                              />
                            </div>

                            <div style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between' }}>
                              <div>
                                <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap', marginBottom: '0.6rem' }}>
                                  {(art.categories || [art.category]).map((cat, cIdx) => (
                                    <span 
                                      key={cIdx}
                                      onClick={(e) => { e.stopPropagation(); setSelectedArticleCategory(cat); }}
                                      style={{ 
                                        backgroundColor: '#af1daa', 
                                        color: '#FFFFFF', 
                                        fontSize: '0.65rem', 
                                        fontWeight: '700', 
                                        padding: '0.2rem 0.55rem', 
                                        borderRadius: '3px',
                                        letterSpacing: '0.5px'
                                      }}
                                    >
                                      {cat.toUpperCase()}
                                    </span>
                                  ))}
                                </div>

                                <h3 style={{ 
                                  fontSize: '1.25rem', 
                                  fontFamily: "'Montserrat', sans-serif", 
                                  fontWeight: '700', 
                                  color: '#7B1FA2', 
                                  marginBottom: '0.6rem', 
                                  lineHeight: '1.3'
                                }}>
                                  <a
                                    href={`/contenido/${encodeURIComponent(getArticleSlug(art))}`}
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      if (isPlainLeftClick(e)) {
                                        e.preventDefault();
                                        openArticleDetail(art);
                                      }
                                    }}
                                    style={{ color: 'inherit', textDecoration: 'none' }}
                                  >
                                    {art.title}
                                  </a>
                                </h3>

                                <p style={{ color: '#475569', fontSize: '0.85rem', lineHeight: '1.6', margin: 0, display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                                  {art.summary}
                                </p>
                              </div>

                              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1rem', paddingTop: '0.65rem', borderTop: '1px solid #F8FAFC', fontSize: '0.78rem' }}>
                                <span style={{ color: '#af1daa', fontWeight: '600' }}>
                                  Autor: {art.author}
                                </span>
                                <span style={{ color: '#94A3B8', fontWeight: '500' }}>
                                  {art.date}
                                </span>
                              </div>
                            </div>
                          </article>
                        ));
                      })()}
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '2rem' }}>
                      {[1, 2, 3].map((num) => (
                        <button
                          key={num}
                          onClick={() => setArticlePage(num)}
                          style={{
                            width: '32px',
                            height: '32px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            backgroundColor: articlePage === num ? '#af1daa' : '#FFFFFF',
                            color: articlePage === num ? '#FFFFFF' : '#475569',
                            border: articlePage === num ? 'none' : '1px solid #E2E8F0',
                            borderRadius: '4px !important',
                            fontSize: '0.8rem',
                            fontWeight: '700',
                            cursor: 'pointer'
                          }}
                        >
                          {num}
                        </button>
                      ))}
                      <span style={{ color: '#94A3B8', padding: '0 0.25rem' }}>...</span>
                      <button
                        onClick={() => setArticlePage(prev => prev + 1)}
                        style={{
                          padding: '0.4rem 0.85rem',
                          backgroundColor: '#FFFFFF',
                          color: '#475569',
                          border: '1px solid #E2E8F0',
                          borderRadius: '4px !important',
                          fontSize: '0.75rem',
                          fontWeight: '700',
                          letterSpacing: '0.5px',
                          cursor: 'pointer'
                        }}
                      >
                        SIGUIENTE
                      </button>
                    </div>

                  </div>

                  {/* SIDEBAR CATÁLOGO */}
                  <aside style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
                    <div className="desktop-areas-widget" style={{ backgroundColor: '#FFFFFF', padding: '1.5rem', borderRadius: '12px', border: '1px solid #F1F5F9' }}>
                      <h3 style={{ 
                        fontSize: '1.1rem', 
                        fontFamily: "'Montserrat', sans-serif", 
                        fontWeight: '700', 
                        color: '#1E1B4B', 
                        marginBottom: '1.25rem',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem'
                      }}>
                        <span style={{ width: '4px', height: '18px', backgroundColor: '#af1daa', borderRadius: '2px', display: 'inline-block' }}></span>
                        Áreas
                      </h3>

                      <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                        {[
                          'Todas',
                          'Compliance',
                          'Buen Gobierno Corporativo',
                          'Gestión de Riesgos',
                          'ESG',
                          'Anti-Corrupción',
                          'SAGRILAFT & PTEE',
                          'Ética e Integridad',
                          'Compliance Penal',
                          'Tax Compliance',
                          'Protección de Datos'
                        ].map((area) => {
                          const isSelected = selectedArticleCategory === area;
                          return (
                            <li 
                              key={area}
                              onClick={() => setSelectedArticleCategory(area)}
                              style={{ 
                                padding: '0.65rem 0',
                                borderBottom: '1px solid #F8FAFC',
                                color: isSelected ? '#af1daa' : '#475569',
                                fontSize: '0.85rem',
                                fontWeight: isSelected ? '700' : '500',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between'
                              }}
                            >
                              <span>{area}</span>
                              {isSelected && <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#af1daa' }}></span>}
                            </li>
                          );
                        })}
                      </ul>
                    </div>

                    <div style={{ backgroundColor: '#FFFFFF', padding: '1.5rem', borderRadius: '12px', border: '1px solid #F1F5F9' }}>
                      <h3 style={{ 
                        fontSize: '1.1rem', 
                        fontFamily: "'Montserrat', sans-serif", 
                        fontWeight: '700', 
                        color: '#1E1B4B', 
                        marginBottom: '1.25rem',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem'
                      }}>
                        <span style={{ width: '4px', height: '18px', backgroundColor: '#af1daa', borderRadius: '2px', display: 'inline-block' }}></span>
                        Artículos relacionados
                      </h3>

                      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                        {[
                          {
                            title: 'Más allá del cumplimiento: una mirada práctica al rol estratégico...',
                            date: '20 DE MAYO DE 2026',
                            image: '/Fotos/Imagen para Inicio - 03.webp'
                          },
                          {
                            title: 'Cumplimiento en la era moderna: el riesgo ya no está solo en el sistema...',
                            date: '25 DE MARZO DE 2026',
                            image: '/Fotos/Imagen para Inicio - 02.webp'
                          },
                          {
                            title: '¿Puede la IA ser la guardia contra el lavado de dinero?',
                            date: '15 DE MARZO DE 2026',
                            image: '/Fotos/Imagen para Inicio - Eventos 04.webp'
                          }
                        ].map((item, rIdx) => (
                          <div 
                            key={rIdx} 
                            onClick={() => {
                              const match = articlesList[rIdx % articlesList.length];
                              if (match) openArticleDetail(match);
                            }}
                            style={{ display: 'flex', gap: '0.85rem', alignItems: 'center', cursor: 'pointer' }}
                          >
                            <div style={{ width: '56px', height: '56px', borderRadius: '6px', overflow: 'hidden', backgroundColor: '#CBD5E1', flexShrink: 0 }}>
                              <img 
                                src={item.image} 
                                alt={item.title}
                                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                onError={(e) => { (e.target as HTMLImageElement).style.backgroundColor = '#CBD5E1'; }}
                              />
                            </div>
                            <div>
                              <h4 style={{ fontSize: '0.82rem', fontFamily: "'Montserrat', sans-serif", fontWeight: '700', color: '#1E1B4B', lineHeight: '1.35', marginBottom: '0.25rem' }}>
                                {item.title}
                              </h4>
                              <span style={{ fontSize: '0.68rem', color: '#94A3B8', fontWeight: '600' }}>
                                {item.date}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                  </aside>

                </div>

              </div>

              {/* FORMULARIO DE CONTACTO/PUBLICACIÓN */}
              <div style={{ backgroundColor: '#FAF5FF', padding: '4rem 1.5rem', marginTop: '4rem', borderTop: '1px solid #f4f4f4' }}>
                <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem', alignItems: 'center' }}>
                  <div>
                    <span style={{ color: '#af1daa', fontSize: '0.75rem', fontWeight: '700', letterSpacing: '1.5px', textTransform: 'uppercase', display: 'block', marginBottom: '0.75rem' }}>
                      TUS PUBLICACIONES CON NOSOTROS
                    </span>
                    <h2 style={{ fontSize: '2.5rem', fontFamily: "'Montserrat', sans-serif", fontWeight: '700', color: '#7B1FA2', lineHeight: '1.2' }}>
                      Si quieres publicar con nosotros, escríbenos.
                    </h2>
                  </div>

                  <div style={{ backgroundColor: '#FFFFFF', padding: '2.5rem', borderRadius: '16px', boxShadow: '0 8px 30px rgba(123,31,162,0.06)', border: '1px solid #f4f4f4' }}>
                    {articleFormSubmitted ? (
                      <div style={{ textAlign: 'center', padding: '1.5rem 0' }}>
                        <CheckCircle2 size={44} style={{ color: '#af1daa', marginBottom: '0.75rem' }} />
                        <h3 style={{ fontSize: '1.2rem', color: '#1E1B4B', fontWeight: '700', marginBottom: '0.35rem' }}>
                          ¡Solicitud Enviada!
                        </h3>
                        <p style={{ color: '#64748B', fontSize: '0.88rem' }}>
                          Muchas gracias. Nuestro Comité Editorial revisará tu propuesta y te contactará en breve.
                        </p>
                      </div>
                    ) : (
                      <form
                        onSubmit={async (e) => {
                          e.preventDefault();
                          if (isSubmittingArticleForm) return;
                          setIsSubmittingArticleForm(true);
                          const res = await submitSolicitud({
                            tipo_solicitud: 'articulo',
                            nombre_completo: articleFormData.name,
                            email: articleFormData.email,
                            motivo_postulacion: articleFormData.message,
                          });
                          setIsSubmittingArticleForm(false);
                          if (res.success) {
                            setArticleFormSubmitted(true);
                            setArticleFormData({ name: '', email: '', message: '' });
                            if (isLoggedIn) refreshSolicitudes();
                          } else {
                            showAdminToast('No se pudo enviar tu propuesta', res.message, 'error');
                          }
                        }}
                        style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}
                      >
                        <div>
                          <input 
                            type="text" 
                            placeholder="Nombre Completo"
                            required
                            value={articleFormData.name}
                            onChange={(e) => setArticleFormData({ ...articleFormData, name: e.target.value })}
                            style={{
                              width: '100%',
                              padding: '0.85rem 0.5rem',
                              border: 'none',
                              borderBottom: '1px solid #CBD5E1',
                              outline: 'none',
                              fontSize: '0.9rem',
                              color: '#1E1B4B',
                              backgroundColor: 'transparent'
                            }}
                          />
                        </div>

                        <div>
                          <input 
                            type="email" 
                            placeholder="Correo Corporativo"
                            required
                            value={articleFormData.email}
                            onChange={(e) => setArticleFormData({ ...articleFormData, email: e.target.value })}
                            style={{
                              width: '100%',
                              padding: '0.85rem 0.5rem',
                              border: 'none',
                              borderBottom: '1px solid #CBD5E1',
                              outline: 'none',
                              fontSize: '0.9rem',
                              color: '#1E1B4B',
                              backgroundColor: 'transparent'
                            }}
                          />
                        </div>

                        <div>
                          <textarea 
                            placeholder="Mensaje"
                            rows={3}
                            required
                            value={articleFormData.message}
                            onChange={(e) => setArticleFormData({ ...articleFormData, message: e.target.value })}
                            style={{
                              width: '100%',
                              padding: '0.85rem 0.5rem',
                              border: 'none',
                              borderBottom: '1px solid #CBD5E1',
                              outline: 'none',
                              fontSize: '0.9rem',
                              color: '#1E1B4B',
                              backgroundColor: 'transparent',
                              resize: 'none'
                            }}
                          />
                        </div>

                        <button 
                          type="submit"
                          disabled={isSubmittingArticleForm}
                          style={{
                            backgroundColor: '#af1daa',
                            color: '#FFFFFF',
                            border: 'none',
                            padding: '0.9rem 1.5rem',
                            fontWeight: '700',
                            fontSize: '0.85rem',
                            letterSpacing: '1px',
                            borderRadius: '9999px !important',
                            cursor: isSubmittingArticleForm ? 'wait' : 'pointer',
                            opacity: isSubmittingArticleForm ? 0.75 : 1,
                            marginTop: '0.5rem',
                            boxShadow: '0 4px 15px rgba(175, 29, 170, 0.25)'
                          }}
                        >
                          {isSubmittingArticleForm ? 'ENVIANDO...' : 'ENVIAR SOLICITUD'}
                        </button>
                      </form>
                    )}
                  </div>
                </div>
              </div>

            </div>
          )
        )}

        {/* ---------------------------------------------------- */}
        {/* PÁGINA 5: OPEN TO WORK (DIRECTORIO DE SERVICIOS)     */}
        {/* ---------------------------------------------------- */}
        {activeTab === 'opentowork' && (
          <div style={{ 
            backgroundColor: '#07060A', 
            color: '#FFFFFF', 
            minHeight: '100vh', 
            paddingTop: '6rem', 
            paddingBottom: '5rem',
            position: 'relative',
            overflow: 'hidden'
          }}>
            
            {/* CÍRCULOS DESENFOCADOS INTERACTIVOS (GLOWING BLURRED ORBS CON MOVIMIENTO INTERACTIVO DE EMPUJE DE MOUSE) */}
            <div style={{
              position: 'absolute',
              inset: 0,
              pointerEvents: 'none',
              overflow: 'hidden',
              zIndex: 0
            }}>
              {/* Círculo 1: Fucsia brillante (Superior Izquierda) */}
              <div style={{
                position: 'absolute',
                top: '-5%',
                left: '8%',
                width: '650px',
                height: '650px',
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(175, 29, 170, 0.42) 0%, rgba(175, 29, 170, 0) 70%)',
                filter: 'blur(90px)',
                transform: `translate(${-mouseOffset.x * 45}px, ${-mouseOffset.y * 45}px)`,
                transition: 'transform 0.25s cubic-bezier(0.1, 0.5, 0.1, 1)',
                willChange: 'transform'
              }} />

              {/* Círculo 2: Magenta / Púrpura Neón (Medio Derecha) */}
              <div style={{
                position: 'absolute',
                top: '20%',
                right: '-6%',
                width: '750px',
                height: '750px',
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(235, 84, 255, 0.35) 0%, rgba(235, 84, 255, 0) 70%)',
                filter: 'blur(110px)',
                transform: `translate(${-mouseOffset.x * -35}px, ${-mouseOffset.y * -35}px)`,
                transition: 'transform 0.25s cubic-bezier(0.1, 0.5, 0.1, 1)',
                willChange: 'transform'
              }} />

              {/* Círculo 3: Violeta Profundo (Inferior Izquierda) */}
              <div style={{
                position: 'absolute',
                top: '55%',
                left: '-5%',
                width: '700px',
                height: '700px',
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(130, 20, 160, 0.38) 0%, rgba(130, 20, 160, 0) 70%)',
                filter: 'blur(100px)',
                transform: `translate(${-mouseOffset.x * 55}px, ${-mouseOffset.y * 55}px)`,
                transition: 'transform 0.25s cubic-bezier(0.1, 0.5, 0.1, 1)',
                willChange: 'transform'
              }} />

              {/* Círculo 4: Rosa / Púrpura Pastel (Inferior Derecha) */}
              <div style={{
                position: 'absolute',
                bottom: '10%',
                right: '20%',
                width: '600px',
                height: '600px',
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(230, 175, 252, 0.28) 0%, rgba(230, 175, 252, 0) 70%)',
                filter: 'blur(95px)',
                transform: `translate(${-mouseOffset.x * -50}px, ${-mouseOffset.y * 50}px)`,
                transition: 'transform 0.25s cubic-bezier(0.1, 0.5, 0.1, 1)',
                willChange: 'transform'
              }} />
            </div>

            {/* HERO CONTAINER CON GLOW PURPURA COMPLETO */}
            <div style={{
              position: 'relative',
              zIndex: 1,
              maxWidth: '1280px',
              margin: '0 auto',
              padding: '2rem 1.5rem 3rem 1.5rem'
            }}>
              
              {/* BADGE SUPERIOR PILL */}
              <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.75rem' }} className="reveal">
                <div style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.6rem',
                  backgroundColor: 'rgba(255, 255, 255, 0.04)',
                  border: '1px solid rgba(235, 84, 255, 0.3)',
                  padding: '0.45rem 1.25rem',
                  borderRadius: '9999px',
                  boxShadow: '0 4px 20px rgba(175, 29, 170, 0.2)'
                }}>
                  <span style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    backgroundColor: '#34D399',
                    boxShadow: '0 0 10px #34D399',
                    display: 'inline-block'
                  }}></span>
                  <span style={{
                    fontSize: '0.72rem',
                    fontWeight: '700',
                    letterSpacing: '1px',
                    textTransform: 'uppercase',
                    color: '#E6AFFC'
                  }}>
                    NETWORK EXCLUSIVO WIC <span style={{ opacity: 0.5, margin: '0 0.3rem' }}>|</span> Directorio Certificado 100%
                  </span>
                </div>
              </div>

              {/* TÍTULO PRINCIPAL HERO OPEN TO WORK */}
              <div style={{ textAlign: 'center', maxWidth: '980px', margin: '0 auto', marginBottom: '1.75rem' }} className="reveal">
                <h1 style={{
                  fontSize: 'clamp(2.4rem, 5vw, 4.2rem)',
                  fontFamily: "'Montserrat', sans-serif",
                  fontWeight: '800',
                  lineHeight: '1.15',
                  letterSpacing: '-1px',
                  color: '#FFFFFF',
                  marginBottom: '1.25rem'
                }}>
                  Visibiliza tu talento,<br />
                  <span style={{ 
                    fontWeight: '300', 
                    fontStyle: 'italic',
                    color: '#EB54FF',
                    fontFamily: "'Montserrat', sans-serif"
                  }}>
                    Hazte notar
                  </span>
                </h1>
                <p style={{
                  fontSize: '1.05rem',
                  color: '#CBD5E1',
                  lineHeight: '1.7',
                  maxWidth: '820px',
                  margin: '0 auto'
                }}>
                  Tu experiencia merece un escenario, no solo una oficina. Este es el espacio exclusivo para que compartas tus servicios de consultoría, e impulses tu marca personal y conectes directamente con quienes buscan tu experiencia.
                </p>
              </div>

              {/* BOTONES PRINCIPALES HERO */}
              <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap', marginBottom: '3.5rem' }} className="reveal">
                <button
                  onClick={() => {
                    const el = document.getElementById('anuncios-grid');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  style={{
                    backgroundColor: '#FFFFFF',
                    color: '#05040A',
                    border: 'none',
                    padding: '0.85rem 1.75rem',
                    borderRadius: '9999px',
                    fontWeight: '700',
                    fontSize: '0.88rem',
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    boxShadow: '0 4px 20px rgba(255, 255, 255, 0.25)',
                    transition: 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-3px) scale(1.03)'}
                  onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0) scale(1)'}
                >
                  Explorar Anuncios Destacados <ArrowRight size={16} />
                </button>
                
                <button
                  onClick={() => setShowOpenToWorkModal(true)}
                  style={{
                    backgroundColor: 'rgba(255, 255, 255, 0.05)',
                    color: '#FFFFFF',
                    border: '1px solid rgba(235, 84, 255, 0.4)',
                    padding: '0.85rem 1.75rem',
                    borderRadius: '9999px',
                    fontWeight: '700',
                    fontSize: '0.88rem',
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    transition: 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-3px) scale(1.03)'}
                  onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0) scale(1)'}
                >
                  <Briefcase size={16} style={{ color: '#eb54ff' }} /> Publicar Perfil Profesional
                </button>
              </div>

              {/* TARJETA DE ESTADÍSTICAS HERO (METRICS COUNTER BAR EXACTA) */}
              <div style={{
                backgroundColor: 'rgba(255, 255, 255, 0.03)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                backdropFilter: 'blur(16px)',
                borderRadius: '20px',
                padding: '1.75rem 2rem',
                maxWidth: '960px',
                margin: '0 auto',
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                gap: '1.5rem',
                textAlign: 'center',
                transition: 'all 0.35s ease'
              }} 
              className="reveal"
              onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.borderColor = 'rgba(235, 84, 255, 0.3)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.08)'; }}
              >
                
                <div style={{ borderRight: '1px solid rgba(255, 255, 255, 0.08)', paddingRight: '1rem' }}>
                  <div style={{ fontSize: '2.2rem', fontWeight: '800', fontFamily: "'Montserrat', sans-serif", color: '#FFFFFF', lineHeight: '1' }}>+100</div>
                  <div style={{ fontSize: '0.68rem', fontWeight: '700', letterSpacing: '1px', textTransform: 'uppercase', color: '#94A3B8', marginTop: '0.4rem' }}>LÍDERES CERTIFICADAS</div>
                </div>

                <div style={{ borderRight: '1px solid rgba(255, 255, 255, 0.08)', paddingRight: '1rem' }}>
                  <div style={{ fontSize: '2.2rem', fontWeight: '800', fontFamily: "'Montserrat', sans-serif", color: '#FFFFFF', lineHeight: '1' }}>100%</div>
                  <div style={{ fontSize: '0.68rem', fontWeight: '700', letterSpacing: '1px', textTransform: 'uppercase', color: '#94A3B8', marginTop: '0.4rem' }}>VALIDACIÓN DE RIGOR</div>
                </div>

                <div style={{ borderRight: '1px solid rgba(255, 255, 255, 0.08)', paddingRight: '1rem' }}>
                  <div style={{ fontSize: '2.2rem', fontWeight: '800', fontFamily: "'Montserrat', sans-serif", color: '#FFFFFF', lineHeight: '1' }}>8+</div>
                  <div style={{ fontSize: '0.68rem', fontWeight: '700', letterSpacing: '1px', textTransform: 'uppercase', color: '#94A3B8', marginTop: '0.4rem' }}>ÁREAS DE ESPECIALIDAD</div>
                </div>

                <div>
                  <div style={{ fontSize: '2.2rem', fontWeight: '800', fontFamily: "'Montserrat', sans-serif", color: '#FFFFFF', lineHeight: '1' }}>0%</div>
                  <div style={{ fontSize: '0.68rem', fontWeight: '700', letterSpacing: '1px', textTransform: 'uppercase', color: '#94A3B8', marginTop: '0.4rem' }}>RIESGOS DE CUMPLIMIENTO</div>
                </div>

              </div>

            </div>

            {/* SECCIÓN PRINCIPAL: FILTROS Y GRILLA DE ANUNCIOS */}
            <div id="anuncios-grid" style={{ maxWidth: '1280px', margin: '3rem auto 0 auto', padding: '0 1.5rem' }}>
              
              {/* BARRA DE FILTROS RESPONSIVE (PUNTO 3) */}
              <div className="anuncios-filter-bar reveal">
                <div className="anuncios-tabs-container">
                  {[
                    { label: `Todos los Anuncios (${ANUNCIOS_DATA.length})`, category: 'Todas' },
                    { label: 'Líderes de Confianza', category: 'Gobierno Corporativo' },
                    { label: 'Conferencistas Magistrales', category: 'Juntas Directivas' },
                    { label: 'SAGRILAFT & PTEE', category: 'SAGRILAFT & PTEE' },
                    { label: 'Investigaciones & Peritaje', category: 'Compliance Penal' }
                  ].map(({ label, category }, idx) => {
                    const isSelected = openToWorkCategory === category;
                    return (
                      <button
                        key={idx}
                        className="anuncios-tab-btn"
                        onClick={() => setOpenToWorkCategory(category)}
                        style={{
                          backgroundColor: isSelected ? '#af1daa' : 'transparent',
                          color: isSelected ? '#FFFFFF' : '#94A3B8',
                          boxShadow: isSelected ? '0 4px 14px rgba(175, 29, 170, 0.4)' : 'none'
                        }}
                      >
                        {label}
                      </button>
                    );
                  })}
                </div>

                <div className="anuncios-counter-badge">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span style={{ width: '7px', height: '7px', borderRadius: '50%', backgroundColor: '#34D399', display: 'inline-block' }}></span>
                    <span>{filteredAnuncios.length} Anuncios Disponibles</span>
                  </div>
                </div>
              </div>

              {/* ESTRUCTURA EDITORIAL: ANUNCIO PRINCIPAL GRANDE, 3 VOLANTES AL COSTADO Y TARJETA 'ÚNETE A WIC' ABAJO */}
              {(() => {
                const masterclassAnuncio = filteredAnuncios.find(a => a.id === 'anuncio-4') || filteredAnuncios[0];
                const otherAnuncios = filteredAnuncios.filter(a => a.id !== masterclassAnuncio?.id);

                return (
                  <div style={{ marginBottom: '4rem' }}>
                    <style>{`
                      .anuncios-layout-container {
                        display: grid;
                        grid-template-columns: 1.15fr 1.85fr;
                        gap: 1.75rem;
                        max-width: 1200px;
                        margin: 0 auto;
                        align-items: stretch;
                      }
                      .anuncio-large-col {
                        width: 100%;
                        aspect-ratio: 4 / 5;
                      }
                      .anuncio-right-col {
                        display: flex;
                        flex-direction: column;
                        gap: 1.5rem;
                        justify-content: space-between;
                        height: 100%;
                      }
                      .anuncio-right-col.no-side-ads {
                        justify-content: flex-end;
                      }
                      .anuncio-right-top-row {
                        display: grid;
                        grid-template-columns: repeat(3, 1fr);
                        gap: 1.25rem;
                      }
                      .anuncio-side-item {
                        width: 100%;
                        aspect-ratio: 4 / 5;
                      }
                      .anuncio-cta-card {
                        flex: 0 0 auto;
                        min-height: 210px;
                      }
                      @media (max-width: 1024px) {
                        .anuncios-layout-container {
                          grid-template-columns: 1fr;
                          max-width: 680px;
                        }
                        .anuncio-large-col {
                          max-width: 520px;
                          margin: 0 auto;
                        }
                        .anuncio-right-col,
                        .anuncio-right-col.no-side-ads {
                          height: auto;
                          justify-content: flex-start;
                        }
                        .anuncio-right-top-row {
                          grid-template-columns: repeat(3, 1fr);
                        }
                      }
                      @media (max-width: 600px) {
                        .anuncio-right-top-row {
                          grid-template-columns: 1fr;
                        }
                        .anuncio-cta-card {
                          flex-direction: column;
                          text-align: center;
                          min-height: auto;
                        }
                      }
                    `}</style>

                    <div className="anuncios-layout-container">
                      {/* 1. ANUNCIO GRANDE PRINCIPAL (IZQUIERDA) -> LLEVA AL PERFIL DE ADRIANA */}
                      {masterclassAnuncio && (
                        <div 
                          key={masterclassAnuncio.id}
                          className="anuncio-large-col anim-scale-in"
                          style={{
                            backgroundColor: '#0E0C16',
                            borderRadius: '26px',
                            overflow: 'hidden',
                            border: '1.5px solid rgba(235, 84, 255, 0.45)',
                            boxShadow: '0 20px 60px rgba(235, 84, 255, 0.25), 0 10px 30px rgba(0, 0, 0, 0.7)',
                            transition: 'transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.4s ease, border-color 0.4s ease',
                            cursor: 'pointer',
                            position: 'relative'
                          }}
                          onClick={() => handleAnuncioClick(masterclassAnuncio)}
                          title={(() => {
                            const target = getTargetMember(masterclassAnuncio);
                            return target ? `Ver perfil profesional de ${target.name}` : `Ver anuncio`;
                          })()}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.transform = 'translateY(-6px) scale(1.015)';
                            e.currentTarget.style.boxShadow = '0 28px 80px rgba(235, 84, 255, 0.5), 0 12px 35px rgba(0, 0, 0, 0.85)';
                            e.currentTarget.style.borderColor = 'rgba(235, 84, 255, 0.85)';
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.transform = 'translateY(0) scale(1)';
                            e.currentTarget.style.boxShadow = '0 20px 60px rgba(235, 84, 255, 0.25), 0 10px 30px rgba(0, 0, 0, 0.7)';
                            e.currentTarget.style.borderColor = 'rgba(235, 84, 255, 0.45)';
                          }}
                        >
                          <img 
                            src={masterclassAnuncio.image} 
                            alt={masterclassAnuncio.title}
                            loading="eager"
                            decoding="async"
                            style={{ 
                              width: '100%', 
                              height: '100%', 
                              objectFit: 'cover', 
                              display: 'block'
                            }}
                          />
                        </div>
                      )}

                      {/* 2. COLUMNA DERECHA: 3 ANUNCIOS ARRIBA + TARJETA 'ÚNETE A WIC' ABAJO */}
                      <div className={`anuncio-right-col ${otherAnuncios.length === 0 ? 'no-side-ads' : ''}`}>
                        {/* FILA SUPERIOR: 3 ANUNCIOS PEQUEÑOS AL COSTADO */}
                        {otherAnuncios.length > 0 && (
                        <div className="anuncio-right-top-row">
                          {otherAnuncios.map((anuncio) => {
                            const targetMember = getTargetMember(anuncio);
                            return (
                              <div 
                                key={anuncio.id}
                                className="anuncio-side-item anim-scale-in"
                                style={{
                                  backgroundColor: '#0E0C16',
                                  borderRadius: '20px',
                                  overflow: 'hidden',
                                  border: '1.5px solid rgba(255, 255, 255, 0.08)',
                                  boxShadow: '0 12px 35px rgba(0, 0, 0, 0.5)',
                                  transition: 'transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.35s ease, border-color 0.35s ease',
                                  cursor: 'pointer',
                                  position: 'relative'
                                }}
                                onClick={() => handleAnuncioClick(anuncio)}
                                title={targetMember ? `Ver perfil profesional de ${targetMember.name}` : `Ver anuncio`}
                                onMouseEnter={(e) => {
                                  e.currentTarget.style.transform = 'translateY(-5px) scale(1.02)';
                                  e.currentTarget.style.boxShadow = '0 18px 40px rgba(235, 84, 255, 0.35)';
                                  e.currentTarget.style.borderColor = 'rgba(235, 84, 255, 0.5)';
                                }}
                                onMouseLeave={(e) => {
                                  e.currentTarget.style.transform = 'translateY(0) scale(1)';
                                  e.currentTarget.style.boxShadow = '0 12px 35px rgba(0, 0, 0, 0.5)';
                                  e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.08)';
                                }}
                              >
                                <img 
                                  src={anuncio.image} 
                                  alt={anuncio.title}
                                  loading="lazy"
                                  decoding="async"
                                  style={{ 
                                    width: '100%', 
                                    height: '100%', 
                                    objectFit: 'cover', 
                                    display: 'block'
                                  }}
                                />
                              </div>
                            );
                          })}
                        </div>
                        )}

                        {/* FILA INFERIOR: TARJETA 'ÚNETE A WIC' */}
                        <div 
                          className="anuncio-cta-card anim-scale-in"
                          style={{
                            backgroundColor: '#0E0C16',
                            borderRadius: '24px',
                            border: '1.5px dashed rgba(235, 84, 255, 0.45)',
                            background: 'radial-gradient(circle at 85% 30%, rgba(235, 84, 255, 0.18) 0%, rgba(14, 12, 22, 0.95) 75%)',
                            boxShadow: '0 16px 45px rgba(0, 0, 0, 0.6)',
                            padding: '1.75rem 2.25rem',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: '1.5rem',
                            cursor: 'pointer',
                            position: 'relative',
                            overflow: 'hidden',
                            transition: 'all 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)'
                          }}
                          onClick={() => setActiveTab('unete')}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.transform = 'translateY(-5px) scale(1.01)';
                            e.currentTarget.style.borderColor = 'rgba(235, 84, 255, 0.85)';
                            e.currentTarget.style.boxShadow = '0 22px 55px rgba(235, 84, 255, 0.35), 0 10px 25px rgba(0,0,0,0.8)';
                            const arrow = e.currentTarget.querySelector('.cta-large-arrow') as HTMLElement;
                            if (arrow) {
                              arrow.style.transform = 'translateX(6px) scale(1.1)';
                              arrow.style.backgroundColor = '#af1daa';
                              arrow.style.borderColor = 'rgba(235, 84, 255, 0.9)';
                            }
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.transform = 'translateY(0) scale(1)';
                            e.currentTarget.style.borderColor = 'rgba(235, 84, 255, 0.45)';
                            e.currentTarget.style.boxShadow = '0 16px 45px rgba(0, 0, 0, 0.6)';
                            const arrow = e.currentTarget.querySelector('.cta-large-arrow') as HTMLElement;
                            if (arrow) {
                              arrow.style.transform = 'translateX(0) scale(1)';
                              arrow.style.backgroundColor = 'rgba(175, 29, 170, 0.25)';
                              arrow.style.borderColor = 'rgba(235, 84, 255, 0.5)';
                            }
                          }}
                        >
                          <div style={{ display: 'flex', alignItems: 'center', gap: '1.4rem' }}>
                            {/* ÍCONO MEGÁFONO EN CÁPSULA RESPLANDECIENTE */}
                            <div style={{
                              width: '64px',
                              height: '64px',
                              borderRadius: '20px',
                              backgroundColor: 'rgba(235, 84, 255, 0.12)',
                              border: '1.5px solid rgba(235, 84, 255, 0.45)',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              flexShrink: 0,
                              boxShadow: '0 0 25px rgba(235, 84, 255, 0.25)'
                            }}>
                              <Megaphone size={30} style={{ color: '#eb54ff' }} />
                            </div>

                            {/* TEXTOS */}
                            <div>
                              <div style={{
                                color: '#eb54ff',
                                fontSize: '0.72rem',
                                fontWeight: '800',
                                letterSpacing: '1.5px',
                                textTransform: 'uppercase',
                                marginBottom: '0.3rem'
                              }}>
                                Convocatoria Abierta
                              </div>
                              <div style={{
                                color: '#FFFFFF',
                                fontSize: '1.6rem',
                                fontWeight: '800',
                                fontFamily: "'Montserrat', sans-serif",
                                lineHeight: '1.2'
                              }}>
                                Únete a WIC
                              </div>
                              <div style={{
                                color: '#94A3B8',
                                fontSize: '0.86rem',
                                fontWeight: '500',
                                marginTop: '0.35rem',
                                maxWidth: '460px',
                                lineHeight: '1.4'
                              }}>
                                Forma parte de una comunidad de alto impacto diseñada por y para mujeres líderes que transforman la cultura ética empresarial.
                              </div>
                            </div>
                          </div>

                          {/* FLECHA GRANDE INDICADORA DE CLIC */}
                          <div 
                            className="cta-large-arrow"
                            style={{
                              width: '56px',
                              height: '56px',
                              borderRadius: '50%',
                              backgroundColor: 'rgba(175, 29, 170, 0.25)',
                              border: '1.5px solid rgba(235, 84, 255, 0.5)',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              color: '#FFFFFF',
                              boxShadow: '0 4px 20px rgba(175, 29, 170, 0.35)',
                              flexShrink: 0,
                              transition: 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)'
                            }}
                            title="Ir a Únete a WIC"
                          >
                            <ArrowRight size={28} strokeWidth={2.5} style={{ color: '#FFFFFF' }} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })()}

              {/* BANNER NEWSLETTER / CONVOCATORIAS DIRECTIVAS (EXACTO SEGÚN MOCKUP FIGMA) */}
              <div 
                className="reveal opentowork-banner-card"
                style={{
                  backgroundColor: '#0E0C16',
                  border: '1px solid rgba(235, 84, 255, 0.3)',
                  borderRadius: '24px',
                  padding: '3rem 2.5rem',
                  backgroundImage: 'radial-gradient(circle at 90% 50%, rgba(175, 29, 170, 0.3) 0%, transparent 60%)',
                  boxShadow: '0 12px 40px rgba(0, 0, 0, 0.5)',
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
                  gap: '2.5rem',
                  alignItems: 'center',
                  transition: 'all 0.35s ease'
                }}
                onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.borderColor = 'rgba(235, 84, 255, 0.6)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.borderColor = 'rgba(235, 84, 255, 0.3)'; }}
              >
                <div>
                  <div style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    backgroundColor: 'rgba(175, 29, 170, 0.18)',
                    color: '#EB54FF',
                    border: '1px solid rgba(235, 84, 255, 0.3)',
                    padding: '0.35rem 0.85rem',
                    borderRadius: '9999px',
                    fontSize: '0.72rem',
                    fontWeight: '700',
                    letterSpacing: '0.5px',
                    textTransform: 'uppercase',
                    marginBottom: '1.25rem'
                  }}>
                    Impulsa tu visibilidad
                  </div>

                  <h2 style={{ fontSize: 'clamp(1.6rem, 3vw, 2.2rem)', fontFamily: "'Montserrat', sans-serif", fontWeight: '800', color: '#FFFFFF', marginBottom: '1rem', lineHeight: '1.2' }}>
                    ¿Deseas publicar tu práctica legal o bufete en WIC Colombia?
                  </h2>
                  <p style={{ color: '#94A3B8', fontSize: '0.9rem', lineHeight: '1.6', margin: 0 }}>
                    Forma parte de una comunidad de alto impacto diseñada por y para mujeres líderes que transforman la cultura ética empresarial.
                  </p>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', width: '100%' }}>
                  <form
                    onSubmit={async (e) => {
                      e.preventDefault();
                      if (isSubmittingOtwQuick || !otwQuickEmail.trim()) return;
                      setIsSubmittingOtwQuick(true);
                      const cleanEmail = otwQuickEmail.trim();
                      const inferredName = cleanEmail.split('@')[0].replace(/[._-]+/g, ' ');
                      const res = await submitSolicitud({
                        tipo_solicitud: 'opentowork',
                        nombre_completo: inferredName || 'Interesada Open to Work',
                        email: cleanEmail,
                        motivo_postulacion: 'Solicitud rápida de contacto para publicar práctica legal o bufete en Open to Work.',
                      });
                      setIsSubmittingOtwQuick(false);
                      if (res.success) {
                        setOtwQuickEmail('');
                        showAdminToast('¡Solicitud registrada!', 'Nuestro equipo se pondrá en contacto contigo a la brevedad.', 'success');
                        if (isLoggedIn) refreshSolicitudes();
                      } else {
                        showAdminToast('No se pudo registrar tu correo', res.message, 'error');
                      }
                    }}
                    style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap', width: '100%' }}
                  >
                    <input 
                      type="email"
                      required
                      value={otwQuickEmail}
                      onChange={(e) => setOtwQuickEmail(e.target.value)}
                      placeholder="correo@corporativo.com"
                      style={{
                        flex: '1 1 200px',
                        minWidth: 0,
                        width: '100%',
                        padding: '0.85rem 1.25rem',
                        backgroundColor: '#05040A',
                        border: '1px solid rgba(255, 255, 255, 0.15)',
                        borderRadius: '9999px',
                        color: '#FFFFFF',
                        fontSize: '0.88rem',
                        outline: 'none',
                        boxSizing: 'border-box'
                      }}
                    />
                    <button
                      type="submit"
                      style={{
                        backgroundColor: '#af1daa',
                        color: '#FFFFFF',
                        border: 'none',
                        padding: '0.85rem 1.5rem',
                        borderRadius: '9999px',
                        fontWeight: '700',
                        fontSize: '0.85rem',
                        cursor: 'pointer',
                        boxShadow: '0 4px 15px rgba(175, 29, 170, 0.4)',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.4rem',
                        transition: 'all 0.25s ease',
                        whiteSpace: 'nowrap'
                      }}
                      onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                      onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                    >
                      PUBLICAR AHORA <ArrowRight size={16} />
                    </button>
                  </form>

                  <div style={{ display: 'flex', justifyContent: 'space-between', color: '#64748B', fontSize: '0.75rem', padding: '0 0.5rem' }}>
                    <span>● OK Correo Spam</span>
                    <span>Estrictamente confidencial</span>
                  </div>
                </div>

              </div>

            </div>

            {/* MODAL LIGHTBOX PARA VISUALIZAR EL ANUNCIO EN ALTA RESOLUCIÓN */}
            {selectedAnuncio && (
              <div 
                onClick={() => setSelectedAnuncio(null)}
                style={{
                  position: 'fixed',
                  inset: 0,
                  backgroundColor: 'rgba(5, 4, 10, 0.92)',
                  backdropFilter: 'blur(12px)',
                  zIndex: 1000,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '1.5rem'
                }}
              >
                <div 
                  onClick={(e) => e.stopPropagation()}
                  style={{
                    backgroundColor: '#0E0C16',
                    border: '1.5px solid rgba(235, 84, 255, 0.4)',
                    borderRadius: '24px',
                    maxWidth: '640px',
                    width: '100%',
                    maxHeight: '92vh',
                    overflowY: 'auto',
                    boxShadow: '0 25px 60px rgba(0,0,0,0.8)',
                    position: 'relative',
                    color: '#FFFFFF',
                    padding: '1.5rem',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center'
                  }}
                >
                  {/* BOTÓN X PARA CERRAR ANUNCIO EN MÓVIL Y DESKTOP (PUNTO 4) */}
                  <button 
                    onClick={() => setSelectedAnuncio(null)}
                    aria-label="Cerrar anuncio"
                    style={{
                      position: 'absolute',
                      top: '0.85rem',
                      right: '0.85rem',
                      backgroundColor: '#0A1128',
                      border: '2px solid #eb54ff',
                      color: '#FFFFFF',
                      width: '42px',
                      height: '42px',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer',
                      zIndex: 50,
                      boxShadow: '0 4px 18px rgba(0, 0, 0, 0.7), 0 0 12px rgba(235, 84, 255, 0.5)',
                      transition: 'all 0.2s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = '#af1daa';
                      e.currentTarget.style.transform = 'scale(1.08)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = '#0A1128';
                      e.currentTarget.style.transform = 'scale(1)';
                    }}
                  >
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'block' }}>
                      <line x1="18" y1="6" x2="6" y2="18"></line>
                      <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                  </button>

                  <div 
                    style={{ 
                      width: '100%', 
                      borderRadius: '16px', 
                      overflow: 'hidden', 
                      marginBottom: '1rem', 
                      backgroundColor: '#07060A',
                      cursor: getTargetMember(selectedAnuncio) ? 'pointer' : 'default'
                    }}
                    onClick={() => {
                      const target = getTargetMember(selectedAnuncio);
                      if (target) {
                        setSelectedAnuncio(null);
                        setActiveTab('miembros');
                        setSelectedMember(target);
                        window.scrollTo({ top: 400, behavior: 'smooth' });
                      }
                    }}
                    title={getTargetMember(selectedAnuncio) ? `Ver perfil profesional de ${getTargetMember(selectedAnuncio)?.name}` : 'Anuncio'}
                  >
                    <img 
                      src={selectedAnuncio.image} 
                      alt={selectedAnuncio.title}
                      style={{ width: '100%', height: 'auto', maxHeight: '78vh', objectFit: 'contain', display: 'block', margin: '0 auto' }}
                    />
                  </div>

                  <div style={{ width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.85rem', paddingTop: '0.25rem', flexWrap: 'wrap' }}>
                    {(() => {
                      const target = getTargetMember(selectedAnuncio);
                      if (target) {
                        return (
                          <button
                            onClick={() => {
                              setSelectedAnuncio(null);
                              setActiveTab('miembros');
                              setSelectedMember(target);
                              window.scrollTo({ top: 400, behavior: 'smooth' });
                            }}
                            style={{
                              backgroundColor: '#af1daa',
                              color: '#FFFFFF',
                              border: 'none',
                              padding: '0.7rem 1.6rem',
                              borderRadius: '9999px',
                              fontSize: '0.85rem',
                              fontWeight: '700',
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '0.5rem',
                              cursor: 'pointer',
                              boxShadow: '0 4px 18px rgba(175, 29, 170, 0.45)',
                              transition: 'all 0.25s ease'
                            }}
                            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#d927d2'}
                            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#af1daa'}
                          >
                            Ver Perfil <ArrowRight size={15} />
                          </button>
                        );
                      }
                      return null;
                    })()}
                    <a 
                      href={selectedAnuncio.image} 
                      download={selectedAnuncio.image.split('/').pop() || "Anuncio-WIC.webp"}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        backgroundColor: 'rgba(255, 255, 255, 0.1)',
                        color: '#FFFFFF',
                        border: '1px solid rgba(255, 255, 255, 0.2)',
                        textDecoration: 'none',
                        padding: '0.7rem 1.5rem',
                        borderRadius: '9999px',
                        fontSize: '0.85rem',
                        fontWeight: '700',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        transition: 'all 0.25s ease'
                      }}
                      onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.2)'}
                      onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.1)'}
                    >
                      Descargar Anuncio <ArrowRight size={15} />
                    </a>
                    <button
                      onClick={() => setSelectedAnuncio(null)}
                      style={{
                        backgroundColor: 'rgba(255, 255, 255, 0.08)',
                        color: '#CBD5E1',
                        border: '1px solid rgba(255, 255, 255, 0.2)',
                        padding: '0.7rem 1.4rem',
                        borderRadius: '9999px',
                        fontSize: '0.85rem',
                        fontWeight: '700',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.4rem',
                        cursor: 'pointer',
                        transition: 'all 0.25s ease'
                      }}
                      onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.18)'}
                      onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.08)'}
                    >
                      <X size={15} /> Cerrar
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* MODAL PARA SOLICITUD DE PUBLICACIÓN EN OPEN TO WORK */}
            {showOpenToWorkModal && (
              <div 
                onClick={() => setShowOpenToWorkModal(false)}
                style={{
                  position: 'fixed',
                  inset: 0,
                  backgroundColor: 'rgba(5, 4, 10, 0.85)',
                  backdropFilter: 'blur(8px)',
                  zIndex: 1000,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '1.5rem'
                }}
              >
                <div 
                  onClick={(e) => e.stopPropagation()}
                  style={{
                    backgroundColor: '#0E0C16',
                    border: '1.5px solid rgba(235, 84, 255, 0.4)',
                    borderRadius: '24px',
                    maxWidth: '560px',
                    width: '100%',
                    padding: '2.5rem',
                    boxShadow: '0 20px 50px rgba(0,0,0,0.6)',
                    position: 'relative',
                    color: '#FFFFFF'
                  }}
                >
                  <button 
                    onClick={() => setShowOpenToWorkModal(false)}
                    aria-label="Cerrar modal"
                    style={{
                      position: 'absolute',
                      top: '1.25rem',
                      right: '1.25rem',
                      background: '#0A1128',
                      border: '1.5px solid #eb54ff',
                      color: '#FFFFFF',
                      width: '38px',
                      height: '38px',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer',
                      zIndex: 20,
                      boxShadow: '0 4px 14px rgba(0,0,0,0.5), 0 0 10px rgba(235, 84, 255, 0.4)'
                    }}
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'block' }}>
                      <line x1="18" y1="6" x2="6" y2="18"></line>
                      <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                  </button>

                  <h3 style={{ fontSize: '1.5rem', fontFamily: "'Montserrat', sans-serif", fontWeight: '800', color: '#FFFFFF', marginBottom: '0.5rem' }}>
                    Solicitud de inclusión Open to Work
                  </h3>
                  <p style={{ color: '#94A3B8', fontSize: '0.88rem', marginBottom: '1.75rem', lineHeight: '1.5' }}>
                    Ingresa tus datos de afiliada para activar tu sello Open to Work en el directorio oficial.
                  </p>

                  {openToWorkFormSubmitted ? (
                    <div style={{ textAlign: 'center', padding: '2rem 0' }}>
                      <CheckCircle2 size={48} style={{ color: '#34D399', marginBottom: '1rem' }} />
                      <h4 style={{ fontSize: '1.2rem', color: '#FFFFFF', fontWeight: '700', marginBottom: '0.4rem' }}>
                        ¡Solicitud recibida con éxito!
                      </h4>
                      <p style={{ color: '#94A3B8', fontSize: '0.88rem' }}>
                        Validaremos tu estado de afiliación WIC y activaremos tu perfil en menos de 24 horas hábiles.
                      </p>
                    </div>
                  ) : (
                    <form 
                      onSubmit={async (e) => {
                        e.preventDefault();
                        if (isSubmittingOtwForm) return;
                        setIsSubmittingOtwForm(true);
                        const res = await submitSolicitud({
                          tipo_solicitud: 'opentowork',
                          nombre_completo: openToWorkFormData.name,
                          email: openToWorkFormData.email,
                          cargo_actual: openToWorkFormData.role,
                          motivo_postulacion: openToWorkFormData.details || `Especialidad / Servicios: ${openToWorkFormData.role}`,
                        });
                        setIsSubmittingOtwForm(false);
                        if (res.success) {
                          setOpenToWorkFormSubmitted(true);
                          setOpenToWorkFormData({ name: '', email: '', role: '', details: '' });
                          if (isLoggedIn) refreshSolicitudes();
                        } else {
                          showAdminToast('No se pudo enviar tu solicitud', res.message, 'error');
                        }
                      }}
                      style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}
                    >
                      <div>
                        <label style={{ display: 'block', fontSize: '0.8rem', color: '#E6AFFC', fontWeight: '700', marginBottom: '0.4rem' }}>
                          Nombre Completo
                        </label>
                        <input 
                          type="text"
                          required
                          placeholder="Tu nombre completo"
                          value={openToWorkFormData.name}
                          onChange={(e) => setOpenToWorkFormData({ ...openToWorkFormData, name: e.target.value })}
                          style={{
                            width: '100%',
                            padding: '0.8rem 1rem',
                            backgroundColor: 'rgba(255, 255, 255, 0.05)',
                            border: '1px solid rgba(255, 255, 255, 0.15)',
                            borderRadius: '8px',
                            color: '#FFFFFF',
                            fontSize: '0.9rem',
                            outline: 'none'
                          }}
                        />
                      </div>

                      <div>
                        <label style={{ display: 'block', fontSize: '0.8rem', color: '#E6AFFC', fontWeight: '700', marginBottom: '0.4rem' }}>
                          Correo Corporativo
                        </label>
                        <input 
                          type="email"
                          required
                          placeholder="correo@ejemplo.com"
                          value={openToWorkFormData.email}
                          onChange={(e) => setOpenToWorkFormData({ ...openToWorkFormData, email: e.target.value })}
                          style={{
                            width: '100%',
                            padding: '0.8rem 1rem',
                            backgroundColor: 'rgba(255, 255, 255, 0.05)',
                            border: '1px solid rgba(255, 255, 255, 0.15)',
                            borderRadius: '8px',
                            color: '#FFFFFF',
                            fontSize: '0.9rem',
                            outline: 'none'
                          }}
                        />
                      </div>

                      <div>
                        <label style={{ display: 'block', fontSize: '0.8rem', color: '#E6AFFC', fontWeight: '700', marginBottom: '0.4rem' }}>
                          Especialidad Principal / Servicios
                        </label>
                        <input 
                          type="text"
                          required
                          placeholder="Ej: Asesoría SAGRILAFT, Junta Directiva, Compliance Penal"
                          value={openToWorkFormData.role}
                          onChange={(e) => setOpenToWorkFormData({ ...openToWorkFormData, role: e.target.value })}
                          style={{
                            width: '100%',
                            padding: '0.8rem 1rem',
                            backgroundColor: 'rgba(255, 255, 255, 0.05)',
                            border: '1px solid rgba(255, 255, 255, 0.15)',
                            borderRadius: '8px',
                            color: '#FFFFFF',
                            fontSize: '0.9rem',
                            outline: 'none'
                          }}
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={isSubmittingOtwForm}
                        style={{
                          backgroundColor: '#af1daa',
                          color: '#FFFFFF',
                          border: 'none',
                          padding: '0.9rem 1.5rem',
                          borderRadius: '8px',
                          fontWeight: '700',
                          fontSize: '0.9rem',
                          cursor: isSubmittingOtwForm ? 'wait' : 'pointer',
                          opacity: isSubmittingOtwForm ? 0.75 : 1,
                          marginTop: '0.5rem',
                          boxShadow: '0 4px 15px rgba(175, 29, 170, 0.4)'
                        }}
                      >
                        {isSubmittingOtwForm ? 'Enviando solicitud...' : 'Enviar solicitud a WIC Colombia'}
                      </button>
                    </form>
                  )}
                </div>
              </div>
            )}

          </div>
        )}

        {/* ---------------------------------------------------- */}
        {/* PÁGINA 6: ÚNETE A WIC (PÁGINA DE ADMISIÓN Y MEMBRESÍAS) */}
        {/* ---------------------------------------------------- */}
        {activeTab === 'unete' && (
          <div style={{
            backgroundColor: '#FAFAFC',
            minHeight: '100vh',
            paddingTop: '6.5rem',
            paddingBottom: '5rem',
            color: '#0A1128'
          }}>

            {/* SECCIÓN 1: HERO DE CONVOCATORIA */}
            <div style={{ maxWidth: '1080px', margin: '0 auto', padding: '1.5rem 1.5rem 2.5rem 1.5rem', textAlign: 'center' }}>
              
              {/* BADGE PILL */}
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', backgroundColor: 'rgba(175, 29, 170, 0.08)', border: '1px solid rgba(175, 29, 170, 0.25)', padding: '0.45rem 1.25rem', borderRadius: '9999px', color: '#af1daa', fontSize: '0.78rem', fontWeight: '700', letterSpacing: '0.5px', textTransform: 'uppercase', marginBottom: '1.5rem' }} className="reveal">
                CONVOCATORIA DE ADMISIÓN ABIERTA 2024
              </div>

              {/* TÍTULO PRINCIPAL */}
              <h1 style={{ fontSize: 'clamp(2.2rem, 5vw, 3.8rem)', fontWeight: '800', lineHeight: '1.15', letterSpacing: '-1px', color: '#0A1128', marginBottom: '1.25rem' }} className="reveal">
                Únete a la Red Líder de<br />
                Mujeres <span style={{ color: '#af1daa' }}>en Compliance</span> en Colombia
              </h1>

              {/* SUBTÍTULO */}
              <p style={{ fontSize: '1.05rem', color: '#475569', lineHeight: '1.65', maxWidth: '780px', margin: '0 auto 2rem auto' }} className="reveal">
                Forma parte de una comunidad de alto impacto diseñada por y para mujeres líderes que transforman la cultura ética empresarial.
              </p>

              {/* BOTONES DE ACCIÓN */}
              <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap', marginBottom: '1.75rem' }} className="reveal">
                <button
                  onClick={() => {
                    const el = document.getElementById('postulacion-form');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  style={{
                    backgroundColor: '#af1daa',
                    color: '#FFFFFF',
                    border: 'none',
                    padding: '0.9rem 2rem',
                    borderRadius: '9999px',
                    fontWeight: '700',
                    fontSize: '0.92rem',
                    cursor: 'pointer',
                    boxShadow: '0 4px 18px rgba(175, 29, 170, 0.4)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    transition: 'all 0.25s ease'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
                  onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                >
                  POSTULAR MI MEMBRESÍA <ArrowRight size={18} />
                </button>

                <button
                  onClick={() => {
                    const el = document.getElementById('planes-membresia');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  style={{
                    backgroundColor: '#FFFFFF',
                    color: '#0A1128',
                    border: '1.5px solid #CBD5E1',
                    padding: '0.9rem 2rem',
                    borderRadius: '9999px',
                    fontWeight: '700',
                    fontSize: '0.92rem',
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    transition: 'all 0.25s ease'
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.borderColor = '#af1daa'; e.currentTarget.style.color = '#af1daa'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.borderColor = '#CBD5E1'; e.currentTarget.style.color = '#0A1128'; }}
                >
                  Ver Planes y Membresías
                </button>
              </div>

              {/* INDICADORES DE CONFIANZA */}
              <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', flexWrap: 'wrap', color: '#64748B', fontSize: '0.82rem', fontWeight: '600' }} className="reveal">
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                  <CheckCircle2 size={16} style={{ color: '#22C55E' }} /> Admisión por comité evaluador
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                  <CheckCircle2 size={16} style={{ color: '#22C55E' }} /> Comunidad activa y networking real
                </span>
              </div>

              {/* MEDIA BOX: CONTENEDOR DE VIDEO DE PRESENTACIÓN WIC */}
              <div 
                className="reveal"
                style={{
                  marginTop: '2.5rem',
                  maxWidth: '920px',
                  margin: '2.5rem auto 0 auto',
                  borderRadius: '24px',
                  position: 'relative',
                  overflow: 'hidden',
                  boxShadow: '0 20px 45px rgba(0, 0, 0, 0.12)',
                  aspectRatio: '16 / 9',
                  backgroundColor: '#000000'
                }}
              >
                <video 
                  src="/intro-wic.mp4"
                  poster="/Fotos/Imagen para Inicio - 01.webp"
                  preload="metadata"
                  controls
                  playsInline
                  autoPlay
                  muted
                  loop
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    display: 'block'
                  }}
                />
              </div>

            </div>

            {/* SECCIÓN 2: FRANJA DE MÉTRICAS (COUNTERS) */}
            <div style={{ maxWidth: '1080px', margin: '2.5rem auto 4.5rem auto', padding: '0 1.5rem' }}>
              <div 
                className="reveal"
                style={{
                  backgroundColor: '#FFFFFF',
                  borderRadius: '20px',
                  border: '1px solid #E2E8F0',
                  padding: '2rem 1rem',
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
                  gap: '1.5rem',
                  textAlign: 'center',
                  boxShadow: '0 4px 20px rgba(0,0,0,0.02)'
                }}
              >
                <div style={{ borderRight: '1px solid #F1F5F9', padding: '0 0.5rem' }}>
                  <div style={{ fontSize: '2.4rem', fontWeight: '800', color: '#af1daa', lineHeight: '1' }}>+50</div>
                  <div style={{ fontSize: '0.72rem', fontWeight: '700', letterSpacing: '0.5px', textTransform: 'uppercase', color: '#64748B', marginTop: '0.5rem' }}>Líderes Afiliadas</div>
                </div>

                <div style={{ borderRight: '1px solid #F1F5F9', padding: '0 0.5rem' }}>
                  <div style={{ fontSize: '2.4rem', fontWeight: '800', color: '#0A1128', lineHeight: '1' }}>+10</div>
                  <div style={{ fontSize: '0.72rem', fontWeight: '700', letterSpacing: '0.5px', textTransform: 'uppercase', color: '#64748B', marginTop: '0.5rem' }}>Sectores & Firmas</div>
                </div>

                <div style={{ borderRight: '1px solid #F1F5F9', padding: '0 0.5rem' }}>
                  <div style={{ fontSize: '2.4rem', fontWeight: '800', color: '#af1daa', lineHeight: '1' }}>+5</div>
                  <div style={{ fontSize: '0.72rem', fontWeight: '700', letterSpacing: '0.5px', textTransform: 'uppercase', color: '#64748B', marginTop: '0.5rem' }}>Años de Trayectoria</div>
                </div>

                <div style={{ borderRight: '1px solid #F1F5F9', padding: '0 0.5rem' }}>
                  <div style={{ fontSize: '2.4rem', fontWeight: '800', color: '#0A1128', lineHeight: '1' }}>CUPOS</div>
                  <div style={{ fontSize: '0.72rem', fontWeight: '700', letterSpacing: '0.5px', textTransform: 'uppercase', color: '#64748B', marginTop: '0.5rem' }}>Limitados por Cohorte</div>
                </div>

                <div style={{ padding: '0 0.5rem' }}>
                  <div style={{ fontSize: '2.4rem', fontWeight: '800', color: '#af1daa', lineHeight: '1' }}>ANUAL</div>
                  <div style={{ fontSize: '0.72rem', fontWeight: '700', letterSpacing: '0.5px', textTransform: 'uppercase', color: '#64748B', marginTop: '0.5rem' }}>Acceso Total WIC</div>
                </div>
              </div>
            </div>

            {/* SECCIÓN 3: BENEFICIOS EXCLUSIVOS PARA MIEMBROS WIC (10 CARDS) */}
            <div style={{ maxWidth: '1080px', margin: '0 auto 5rem auto', padding: '0 1.5rem' }}>
              <div style={{ textAlign: 'center', marginBottom: '3rem' }} className="reveal">
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', backgroundColor: 'rgba(175, 29, 170, 0.08)', border: '1px solid rgba(175, 29, 170, 0.25)', padding: '0.4rem 1.25rem', borderRadius: '9999px', color: '#af1daa', fontSize: '0.78rem', fontWeight: '700', letterSpacing: '0.5px', textTransform: 'uppercase', marginBottom: '1rem' }}>
                  LO QUE OBTIENES AL SER PARTE
                </div>
                <h2 style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.5rem)', fontWeight: '800', color: '#0A1128', marginBottom: '0.75rem' }}>
                  Beneficios Exclusivos para Miembros WIC
                </h2>
                <p style={{ color: '#64748B', fontSize: '0.98rem', maxWidth: '680px', margin: '0 auto', lineHeight: '1.6' }}>
                  Una membresía diseñada para acelerar tu desarrollo profesional, potenciar tu red de contactos de alta dirección y dar visibilidad a tu liderazgo ético.
                </p>
              </div>

              {/* GRID 2 COLUMNAS DE 10 BENEFICIOS */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
                gap: '1.5rem'
              }}>
                {[
                  {
                    icon: <Users size={22} style={{ color: '#af1daa' }} />,
                    title: 'Desayunos Privados & Networking VIP',
                    desc: 'Espacios de alta dirección para intercambiar experiencias y generar alianzas estratégicas con socias y directoras jurídicas de primer nivel.'
                  },
                  {
                    icon: <Briefcase size={22} style={{ color: '#af1daa' }} />,
                    title: 'Directorio Profesional Open to Work',
                    desc: 'Posicionamiento y visibilidad de tus credenciales y áreas de especialidad ante juntas directivas y corporaciones aliadas.'
                  },
                  {
                    icon: <Award size={22} style={{ color: '#af1daa' }} />,
                    title: 'Programa de Mentoría de Alto Nivel',
                    desc: 'Conexión personalizada con líderes consolidadas para guiar tu crecimiento en gobierno corporativo y toma de decisiones.'
                  },
                  {
                    icon: <FileText size={22} style={{ color: '#af1daa' }} />,
                    title: 'Visibilidad en Medios y Publicaciones',
                    desc: 'Publicación y difusión de tus artículos técnicos y columnas de opinión a través de los canales institucionales de WIC y medios afiliados.'
                  },
                  {
                    icon: <Sparkles size={22} style={{ color: '#af1daa' }} />,
                    title: 'Participación en Eventos como Speaker',
                    desc: 'Oportunidad para ser panelista o conferencista en nuestros conversatorios, foros y congresos especializados.'
                  },
                  {
                    icon: <TrendingUp size={22} style={{ color: '#af1daa' }} />,
                    title: 'Acceso a la Bolsa de Empleo y Mandatos',
                    desc: 'Convocatorias directas para temas de juntas directivas, comités de ética, peritajes y asesorías corporativas de alta complejidad.'
                  },
                  {
                    icon: <ShieldCheck size={22} style={{ color: '#af1daa' }} />,
                    title: 'Comunidad de Consulta y Apoyo Técnico',
                    desc: 'Canal privado de consulta y debate entre afiliadas para resolver inquietudes doctrinales, SAGRILAFT y PTEE en tiempo real.'
                  },
                  {
                    icon: <BookOpen size={22} style={{ color: '#af1daa' }} />,
                    title: 'Descuentos en Certificaciones y Posgrados',
                    desc: 'Convenios con universidades y academias internacionales para acceder a tarifas preferenciales en formación continua.'
                  },
                  {
                    icon: <UserCheck size={22} style={{ color: '#af1daa' }} />,
                    title: 'Sello Oficial de Acreditación WIC',
                    desc: 'Distintivo digital que acredita tu pertenencia a la red femenina líder en integridad y cumplimiento normativo en Colombia.'
                  },
                  {
                    icon: <Globe size={22} style={{ color: '#af1daa' }} />,
                    title: 'Comités Técnicos Especializados',
                    desc: 'Participación activa en mesas temáticas sobre compliance penal, Fintech, debida diligencia y protección de datos.'
                  }
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className="reveal"
                    style={{
                      backgroundColor: '#FFFFFF',
                      borderRadius: '16px',
                      padding: '1.75rem',
                      border: '1px solid #E2E8F0',
                      display: 'flex',
                      gap: '1.25rem',
                      alignItems: 'flex-start',
                      boxShadow: '0 2px 10px rgba(0,0,0,0.02)',
                      transition: 'all 0.25s ease'
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.borderColor = 'rgba(175, 29, 170, 0.3)'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.borderColor = '#E2E8F0'; }}
                  >
                    <div style={{
                      backgroundColor: 'rgba(175, 29, 170, 0.08)',
                      padding: '0.85rem',
                      borderRadius: '12px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0
                    }}>
                      {item.icon}
                    </div>
                    <div>
                      <h3 style={{ fontSize: '1.05rem', fontWeight: '800', color: '#0A1128', marginBottom: '0.4rem', lineHeight: '1.3' }}>
                        {item.title}
                      </h3>
                      <p style={{ fontSize: '0.86rem', color: '#64748B', lineHeight: '1.55', margin: 0 }}>
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* SECCIÓN 4: PLANES DE MEMBRESÍA Y ACCESO INSTITUCIONAL (PRICING TABLE) */}
            <div id="planes-membresia" style={{ maxWidth: '1000px', margin: '0 auto 5rem auto', padding: '0 1.5rem' }}>
              <div style={{ textAlign: 'center', marginBottom: '3rem' }} className="reveal">
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', backgroundColor: 'rgba(175, 29, 170, 0.08)', border: '1px solid rgba(175, 29, 170, 0.25)', padding: '0.4rem 1.25rem', borderRadius: '9999px', color: '#af1daa', fontSize: '0.78rem', fontWeight: '700', letterSpacing: '0.5px', textTransform: 'uppercase', marginBottom: '1rem' }}>
                  INVERSIÓN EN TU DESARROLLO
                </div>
                <h2 style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.5rem)', fontWeight: '800', color: '#0A1128', marginBottom: '0.75rem' }}>
                  Planes de Membresía y Acceso Institucional
                </h2>
                <p style={{ color: '#64748B', fontSize: '0.98rem', maxWidth: '680px', margin: '0 auto', lineHeight: '1.6' }}>
                  Selecciona el nivel que mejor represente tus metas profesionales o el posicionamiento de tu firma u organización.
                </p>
              </div>

              {/* 2 TARJETAS DE PLANES */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
                gap: '2rem',
                alignItems: 'stretch'
              }}>
                
                {/* TARJETA 1: MEMBRESÍA ANUAL ESTÁNDAR */}
                <div 
                  className="reveal"
                  style={{
                    backgroundColor: '#FFFFFF',
                    borderRadius: '24px',
                    border: unetePlanSelected === 'estandar' ? '2px solid #af1daa' : '1px solid #E2E8F0',
                    padding: '2.5rem 2.25rem',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    boxShadow: unetePlanSelected === 'estandar' ? '0 8px 30px rgba(175, 29, 170, 0.15)' : '0 4px 20px rgba(0,0,0,0.03)',
                    position: 'relative'
                  }}
                >
                  <div>
                    <span style={{
                      backgroundColor: '#F1F5F9',
                      color: '#475569',
                      padding: '0.35rem 0.85rem',
                      borderRadius: '9999px',
                      fontSize: '0.75rem',
                      fontWeight: '700',
                      letterSpacing: '0.5px',
                      textTransform: 'uppercase',
                      display: 'inline-block',
                      marginBottom: '1.25rem'
                    }}>
                      INDIVIDUAL
                    </span>

                    <h3 style={{ fontSize: '1.4rem', fontWeight: '800', color: '#0A1128', marginBottom: '0.5rem' }}>
                      Afiliación Estándar WIC
                    </h3>
                    <p style={{ color: '#64748B', fontSize: '0.88rem', lineHeight: '1.5', marginBottom: '1.5rem' }}>
                      Para abogadas y profesionales del compliance que buscan visibilidad, comunidad y networking de alto nivel.
                    </p>

                    <div style={{ marginBottom: '1.75rem', paddingBottom: '1.5rem', borderBottom: '1px solid #F1F5F9' }}>
                      <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.45rem' }}>
                        <span style={{ fontSize: '2.4rem', fontWeight: '900', color: '#0A1128' }}>$100</span>
                        <span style={{ fontSize: '0.9rem', color: '#64748B', fontWeight: '700' }}>USD</span>
                      </div>
                      <span style={{ fontSize: '0.78rem', color: '#94A3B8' }}>Membresía anual • Acceso a todos los beneficios estándar</span>
                    </div>

                    <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 2rem 0', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                      {[
                        'Desayunos Privados & Networking VIP',
                        'Directorio Profesional Open to Work',
                        'Programa de Mentoría de Alto Nivel',
                        'Visibilidad en Medios y Publicaciones',
                        'Participación en Eventos como Speaker',
                        'Acceso a la Bolsa de Empleo y Mandatos',
                        'Comunidad de Consulta y Apoyo Técnico',
                        'Descuentos en Certificaciones y Posgrados',
                        'Sello Oficial de Acreditación WIC',
                        'Comités Técnicos Especializados'
                      ].map((feat, idx) => (
                        <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.65rem', fontSize: '0.86rem', color: '#334155', lineHeight: '1.4' }}>
                          <CheckCircle2 size={16} style={{ color: '#22C55E', flexShrink: 0, marginTop: '2px' }} />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    onClick={() => {
                      setUnetePlanSelected('estandar');
                      setUneteFormData(prev => ({ ...prev, plan: 'Afiliación Estándar WIC ($100 USD)' }));
                      const el = document.getElementById('postulacion-form');
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }}
                    style={{
                      backgroundColor: '#FFFFFF',
                      color: '#0A1128',
                      border: '1.5px solid #CBD5E1',
                      padding: '0.9rem 1.5rem',
                      borderRadius: '9999px',
                      fontWeight: '700',
                      fontSize: '0.9rem',
                      cursor: 'pointer',
                      width: '100%',
                      textAlign: 'center',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.5rem',
                      transition: 'all 0.25s ease'
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.borderColor = '#af1daa'; e.currentTarget.style.color = '#af1daa'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.borderColor = '#CBD5E1'; e.currentTarget.style.color = '#0A1128'; }}
                  >
                    POSTULAR A ESTE PLAN <ArrowRight size={16} />
                  </button>
                </div>

                {/* TARJETA 2: AFILIACIÓN CORPORATIVA WIC (DESTACADA) */}
                <div 
                  className="reveal"
                  style={{
                    backgroundColor: '#FFFFFF',
                    borderRadius: '24px',
                    border: unetePlanSelected === 'corporativa' ? '2.5px solid #af1daa' : '1.5px solid rgba(175, 29, 170, 0.5)',
                    padding: '2.5rem 2.25rem',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    boxShadow: unetePlanSelected === 'corporativa' ? '0 12px 40px rgba(175, 29, 170, 0.22)' : '0 6px 25px rgba(175, 29, 170, 0.1)',
                    position: 'relative'
                  }}
                >
                  {/* BADGE DESTACADO SUPERIOR */}
                  <div style={{
                    position: 'absolute',
                    top: '-13px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    backgroundColor: '#af1daa',
                    color: '#FFFFFF',
                    padding: '0.35rem 1.25rem',
                    borderRadius: '9999px',
                    fontSize: '0.72rem',
                    fontWeight: '800',
                    letterSpacing: '0.5px',
                    textTransform: 'uppercase',
                    boxShadow: '0 4px 12px rgba(175, 29, 170, 0.4)'
                  }}>
                    DESTACADA
                  </div>

                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', marginTop: '0.25rem' }}>
                      <span style={{
                        backgroundColor: 'rgba(175, 29, 170, 0.1)',
                        color: '#af1daa',
                        padding: '0.35rem 0.85rem',
                        borderRadius: '9999px',
                        fontSize: '0.75rem',
                        fontWeight: '700',
                        letterSpacing: '0.5px',
                        textTransform: 'uppercase'
                      }}>
                        EMPRESAS & FIRMAS
                      </span>
                    </div>

                    <h3 style={{ fontSize: '1.4rem', fontWeight: '800', color: '#0A1128', marginBottom: '0.5rem' }}>
                      Afiliación Corporativa WIC
                    </h3>
                    <p style={{ color: '#64748B', fontSize: '0.88rem', lineHeight: '1.5', marginBottom: '1.5rem' }}>
                      Para empresas, firmas y organizaciones que desean respaldar el ecosistema e integrar a su equipo de cumplimiento.
                    </p>

                    <div style={{ marginBottom: '1.75rem', paddingBottom: '1.5rem', borderBottom: '1px solid #F1F5F9' }}>
                      <div style={{ fontSize: '1.2rem', fontWeight: '800', color: '#af1daa', lineHeight: '1.3', marginBottom: '0.35rem' }}>
                        Contáctanos para más información
                      </div>
                      <a
                        href="mailto:informes@wiccolombia.com"
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.4rem',
                          fontSize: '0.88rem',
                          fontWeight: '700',
                          color: '#0A1128',
                          textDecoration: 'underline'
                        }}
                      >
                        <Mail size={15} style={{ color: '#af1daa' }} />
                        informes@wiccolombia.com
                      </a>
                    </div>

                    <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 2rem 0', display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                      {[
                        {
                          title: 'Afiliación de Hasta 3 Miembros:',
                          desc: 'Derecho a afiliar hasta tres personas naturales de su organización, quienes gozarán de todos los beneficios de la membresía estándar, salvo oferta distinta acordada por correo.'
                        },
                        {
                          title: 'Sello Distintivo de Firma Aliada:',
                          desc: 'Derecho de uso del logo de WIC Colombia como empresa asociada en sus correos institucionales y redes sociales, como señal de compromiso con la integridad y el cumplimiento normativo.'
                        },
                        {
                          title: 'Acceso Libre y Prioritario a Eventos:',
                          desc: 'Entrada sin costo y con reserva preferente a los eventos gratuitos organizados por WIC Colombia.'
                        },
                        {
                          title: 'Descuento Exclusivo del 10%:',
                          desc: 'Tarifa preferencial en eventos, capacitaciones in-house y programas de pago de la red.'
                        },
                        {
                          title: 'Espacios para Publicar Contenidos:',
                          desc: 'Difusión de sus contenidos web, blogs y publicaciones en el portal y en todas las redes de WIC Colombia.'
                        },
                        {
                          title: 'Difusión de Ofertas Laborales de Compliance:',
                          desc: 'Publicación directa de sus vacantes en los grupos de difusión de la red, con acceso a talento especializado.'
                        }
                      ].map((feat, idx) => (
                        <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.65rem', fontSize: '0.85rem', color: '#1E293B', lineHeight: '1.45' }}>
                          <CheckCircle2 size={16} style={{ color: '#af1daa', flexShrink: 0, marginTop: '3px' }} />
                          <span>
                            <strong style={{ color: '#0A1128' }}>{feat.title}</strong> {feat.desc}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    onClick={() => {
                      setUnetePlanSelected('corporativa');
                      setUneteFormData(prev => ({ ...prev, plan: 'Afiliación Corporativa WIC (Contáctanos - informes@wiccolombia.com)' }));
                      const el = document.getElementById('postulacion-form');
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }}
                    style={{
                      background: 'linear-gradient(135deg, #af1daa 0%, #eb54ff 100%)',
                      color: '#FFFFFF',
                      border: 'none',
                      padding: '0.95rem 1.5rem',
                      borderRadius: '9999px',
                      fontWeight: '700',
                      fontSize: '0.9rem',
                      cursor: 'pointer',
                      width: '100%',
                      textAlign: 'center',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.5rem',
                      boxShadow: '0 6px 20px rgba(175, 29, 170, 0.4)',
                      transition: 'all 0.25s ease'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.02)'}
                    onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                  >
                    POSTULAR A PLAN CORPORATIVO <ArrowRight size={16} />
                  </button>
                </div>

              </div>
            </div>

            {/* SECCIÓN 5: FORMULARIO DE POSTULACIÓN / ADMISIÓN CON FOTO REFERENCIAL */}
            <div id="postulacion-form" style={{ maxWidth: '1160px', margin: '0 auto', padding: '0 1.5rem' }}>
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
                gap: '2.5rem',
                alignItems: 'stretch'
              }}>
                {/* TARJETA VISUAL REFERENCIAL */}
                <div 
                  className="reveal"
                  style={{
                    borderRadius: '24px',
                    overflow: 'hidden',
                    position: 'relative',
                    minHeight: '520px',
                    boxShadow: '0 12px 40px rgba(10, 17, 40, 0.08)',
                    border: '1px solid #E2E8F0',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'flex-end',
                    backgroundColor: '#0F172A'
                  }}
                >
                  <img 
                    src="/Fotos/Imagen para Inicio - 01.webp" 
                    alt="Líderes Women in Compliance Colombia" 
                    style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover'
                    }}
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = '/Fotos/Imagen para Inicio - 01.webp';
                    }}
                  />
                  <div style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(180deg, rgba(15, 23, 42, 0.15) 0%, rgba(15, 23, 42, 0.45) 35%, rgba(15, 23, 42, 0.94) 100%)'
                  }} />
                  <div style={{
                    position: 'relative',
                    zIndex: 2,
                    padding: '2.75rem 2.25rem',
                    color: '#FFFFFF'
                  }}>
                    <div style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.45rem',
                      backgroundColor: 'rgba(235, 84, 255, 0.22)',
                      backdropFilter: 'blur(8px)',
                      border: '1px solid rgba(255, 255, 255, 0.3)',
                      padding: '0.4rem 1rem',
                      borderRadius: '9999px',
                      fontSize: '0.74rem',
                      fontWeight: '800',
                      letterSpacing: '0.6px',
                      textTransform: 'uppercase',
                      marginBottom: '1.25rem',
                      color: '#FFFFFF'
                    }}>
                      <Sparkles size={14} style={{ color: '#eb54ff' }} />
                      RED DE LIDERAZGO ÉTICO
                    </div>
                    <h3 style={{
                      fontSize: 'clamp(1.35rem, 2.2vw, 1.7rem)',
                      fontWeight: '800',
                      lineHeight: '1.3',
                      marginBottom: '0.85rem',
                      color: '#FFFFFF'
                    }}>
                      Tu experiencia es poder. Es hora de que el mundo te conozca.
                    </h3>
                    <p style={{
                      fontSize: '0.92rem',
                      color: '#E2E8F0',
                      lineHeight: '1.6',
                      marginBottom: '1.5rem'
                    }}>
                      Conecta con tomadores de decisiones, comparte tu visión, accede a convocatorias exclusivas de juntas directivas y fortalece tu posición en el compliance nacional e internacional.
                    </p>
                    <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap', borderTop: '1px solid rgba(255, 255, 255, 0.2)', paddingTop: '1.25rem' }}>
                      <div>
                        <div style={{ fontSize: '1.35rem', fontWeight: '900', color: '#eb54ff' }}>+100</div>
                        <div style={{ fontSize: '0.75rem', color: '#CBD5E1', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Abogadas & Oficiales</div>
                      </div>
                      <div>
                        <div style={{ fontSize: '1.35rem', fontWeight: '900', color: '#eb54ff' }}>100%</div>
                        <div style={{ fontSize: '0.75rem', color: '#CBD5E1', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Enfoque en Integridad</div>
                      </div>
                      <div>
                        <div style={{ fontSize: '1.35rem', fontWeight: '900', color: '#eb54ff' }}>VIP</div>
                        <div style={{ fontSize: '0.75rem', color: '#CBD5E1', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Red de Contactos</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* TARJETA DEL FORMULARIO */}
                <div 
                  className="reveal"
                  style={{
                    backgroundColor: '#FFFFFF',
                    borderRadius: '24px',
                    padding: '3rem 2.5rem',
                    border: '1px solid #E2E8F0',
                    boxShadow: '0 10px 40px rgba(0,0,0,0.05)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center'
                  }}
                >
                  <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', backgroundColor: 'rgba(175, 29, 170, 0.08)', border: '1px solid rgba(175, 29, 170, 0.25)', padding: '0.4rem 1.25rem', borderRadius: '9999px', color: '#af1daa', fontSize: '0.78rem', fontWeight: '700', letterSpacing: '0.5px', textTransform: 'uppercase', marginBottom: '1rem' }}>
                      ADMISIONES ABIERTAS WIC
                    </div>
                    <h3 style={{ fontSize: '1.75rem', fontWeight: '800', color: '#0A1128', marginBottom: '0.5rem' }}>
                      ¿Lista para transformar tu alcance profesional?
                    </h3>
                    <p style={{ color: '#64748B', fontSize: '0.9rem', lineHeight: '1.5' }}>
                      Diligencia tu información de postulación. Nuestro comité de admisiones evaluará tu perfil en menos de 48 horas hábiles.
                    </p>
                  </div>

                {uneteFormSubmitted ? (
                  <div style={{ textAlign: 'center', padding: '2.5rem 1rem' }}>
                    <div style={{ width: '64px', height: '64px', backgroundColor: '#DCFCE7', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.25rem auto' }}>
                      <CheckCircle2 size={36} style={{ color: '#166534' }} />
                    </div>
                    <h4 style={{ fontSize: '1.4rem', fontWeight: '800', color: '#0A1128', marginBottom: '0.5rem' }}>
                      ¡Postulación enviada exitosamente!
                    </h4>
                    <p style={{ color: '#64748B', fontSize: '0.92rem', lineHeight: '1.6', maxWidth: '480px', margin: '0 auto 1.5rem auto' }}>
                      Hemos recibido tus datos con éxito. El comité directivo de Women in Compliance Colombia revisará tu postulación y te contactará a través de tu correo corporativo.
                    </p>
                    <button
                      onClick={() => setUneteFormSubmitted(false)}
                      style={{
                        backgroundColor: '#af1daa',
                        color: '#FFFFFF',
                        border: 'none',
                        padding: '0.75rem 1.5rem',
                        borderRadius: '9999px',
                        fontWeight: '700',
                        fontSize: '0.85rem',
                        cursor: 'pointer'
                      }}
                    >
                      Enviar otra postulación
                    </button>
                  </div>
                ) : (
                  <form 
                    onSubmit={async (e) => {
                      e.preventDefault();
                      if (isSubmittingUneteForm) return;
                      setIsSubmittingUneteForm(true);
                      const res = await submitSolicitud({
                        tipo_solicitud: 'afiliacion',
                        nombre_completo: uneteFormData.name,
                        email: uneteFormData.email,
                        telefono: uneteFormData.phone,
                        empresa: uneteFormData.company,
                        plan_interes: uneteFormData.plan,
                        experiencia_anos: uneteFormData.experience,
                        linkedin_url: uneteFormData.linkedin,
                      });
                      setIsSubmittingUneteForm(false);
                      if (res.success) {
                        setUneteFormSubmitted(true);
                        if (isLoggedIn) refreshSolicitudes();
                      } else {
                        showAdminToast('No se pudo enviar tu postulación', res.message, 'error');
                      }
                    }}
                    style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}
                  >
                    <div>
                      <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '700', color: '#1E293B', marginBottom: '0.4rem' }}>
                        NOMBRE COMPLETO *
                      </label>
                      <input 
                        type="text"
                        required
                        placeholder="Ej. Dra. Camila Restrepo"
                        value={uneteFormData.name}
                        onChange={(e) => setUneteFormData({ ...uneteFormData, name: e.target.value })}
                        style={{
                          width: '100%',
                          padding: '0.85rem 1.25rem',
                          backgroundColor: '#F8FAFC',
                          border: '1px solid #E2E8F0',
                          borderRadius: '10px',
                          color: '#0A1128',
                          fontSize: '0.9rem',
                          outline: 'none'
                        }}
                      />
                    </div>

                    <div>
                      <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '700', color: '#1E293B', marginBottom: '0.4rem' }}>
                        CORREO ELECTRÓNICO CORPORATIVO *
                      </label>
                      <input 
                        type="email"
                        required
                        placeholder="correo@empresa.com"
                        value={uneteFormData.email}
                        onChange={(e) => setUneteFormData({ ...uneteFormData, email: e.target.value })}
                        style={{
                          width: '100%',
                          padding: '0.85rem 1.25rem',
                          backgroundColor: '#F8FAFC',
                          border: '1px solid #E2E8F0',
                          borderRadius: '10px',
                          color: '#0A1128',
                          fontSize: '0.9rem',
                          outline: 'none'
                        }}
                      />
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
                      <div>
                        <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '700', color: '#1E293B', marginBottom: '0.4rem' }}>
                          TELÉFONO / WHATSAPP *
                        </label>
                        <input 
                          type="tel"
                          required
                          placeholder="+57 300 123 4567"
                          value={uneteFormData.phone}
                          onChange={(e) => setUneteFormData({ ...uneteFormData, phone: e.target.value })}
                          style={{
                            width: '100%',
                            padding: '0.85rem 1.25rem',
                            backgroundColor: '#F8FAFC',
                            border: '1px solid #E2E8F0',
                            borderRadius: '10px',
                            color: '#0A1128',
                            fontSize: '0.9rem',
                            outline: 'none'
                          }}
                        />
                      </div>

                      <div>
                        <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '700', color: '#1E293B', marginBottom: '0.4rem' }}>
                          AÑOS DE EXPERIENCIA *
                        </label>
                        <select 
                          value={uneteFormData.experience}
                          onChange={(e) => setUneteFormData({ ...uneteFormData, experience: e.target.value })}
                          style={{
                            width: '100%',
                            padding: '0.85rem 1.25rem',
                            backgroundColor: '#F8FAFC',
                            border: '1px solid #E2E8F0',
                            borderRadius: '10px',
                            color: '#0A1128',
                            fontSize: '0.9rem',
                            outline: 'none'
                          }}
                        >
                          <option value="1 - 3 años">1 - 3 años</option>
                          <option value="4 - 7 años">4 - 7 años</option>
                          <option value="8 - 12 años">8 - 12 años</option>
                          <option value="+12 años">+12 años (Liderazgo Sénior)</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '700', color: '#1E293B', marginBottom: '0.4rem' }}>
                        PLAN DE TU INTERÉS *
                      </label>
                      <select 
                        value={uneteFormData.plan}
                        onChange={(e) => setUneteFormData({ ...uneteFormData, plan: e.target.value })}
                        style={{
                          width: '100%',
                          padding: '0.85rem 1.25rem',
                          backgroundColor: '#F8FAFC',
                          border: '1px solid #E2E8F0',
                          borderRadius: '10px',
                          color: '#0A1128',
                          fontSize: '0.9rem',
                          outline: 'none'
                        }}
                      >
                        <option value="Afiliación Estándar WIC ($100 USD)">Afiliación Estándar WIC ($100 USD)</option>
                        <option value="Afiliación Corporativa WIC (Contáctanos - informes@wiccolombia.com)">Afiliación Corporativa WIC (Contáctanos - informes@wiccolombia.com)</option>
                      </select>
                    </div>

                    <div>
                      <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '700', color: '#1E293B', marginBottom: '0.4rem' }}>
                        EMPRESA / FIRMA ACTUAL & CARGO *
                      </label>
                      <input 
                        type="text"
                        required
                        placeholder="Ej. Socia Directora en Firma Legal / Oficial de Cumplimiento"
                        value={uneteFormData.company}
                        onChange={(e) => setUneteFormData({ ...uneteFormData, company: e.target.value })}
                        style={{
                          width: '100%',
                          padding: '0.85rem 1.25rem',
                          backgroundColor: '#F8FAFC',
                          border: '1px solid #E2E8F0',
                          borderRadius: '10px',
                          color: '#0A1128',
                          fontSize: '0.9rem',
                          outline: 'none'
                        }}
                      />
                    </div>

                    <div>
                      <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '700', color: '#1E293B', marginBottom: '0.4rem' }}>
                        ENLACE A TU PERFIL DE LINKEDIN *
                      </label>
                      <input 
                        type="url"
                        required
                        placeholder="https://linkedin.com/in/tu-perfil"
                        value={uneteFormData.linkedin}
                        onChange={(e) => setUneteFormData({ ...uneteFormData, linkedin: e.target.value })}
                        style={{
                          width: '100%',
                          padding: '0.85rem 1.25rem',
                          backgroundColor: '#F8FAFC',
                          border: '1px solid #E2E8F0',
                          borderRadius: '10px',
                          color: '#0A1128',
                          fontSize: '0.9rem',
                          outline: 'none'
                        }}
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmittingUneteForm}
                      style={{
                        backgroundColor: '#af1daa',
                        color: '#FFFFFF',
                        border: 'none',
                        padding: '1rem 2rem',
                        borderRadius: '9999px',
                        fontWeight: '700',
                        fontSize: '0.95rem',
                        cursor: isSubmittingUneteForm ? 'wait' : 'pointer',
                        opacity: isSubmittingUneteForm ? 0.75 : 1,
                        marginTop: '0.5rem',
                        boxShadow: '0 4px 18px rgba(175, 29, 170, 0.4)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '0.5rem',
                        transition: 'all 0.25s ease'
                      }}
                      onMouseEnter={(e) => { if (!isSubmittingUneteForm) e.currentTarget.style.transform = 'scale(1.02)'; }}
                      onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                    >
                      {isSubmittingUneteForm ? 'ENVIANDO POSTULACIÓN...' : <>SOLICITAR MI INGRESO A WIC COLOMBIA <ArrowRight size={18} /></>}
                    </button>

                    <div style={{ 
                      textAlign: 'center', 
                      color: '#94A3B8', 
                      fontSize: '0.75rem', 
                      marginTop: '0.5rem',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.45rem',
                      lineHeight: '1.4'
                    }}>
                      <LockIcon size={14} style={{ color: '#94A3B8', flexShrink: 0 }} />
                      <span>Tus datos están protegidos por nuestra estricta política de confidencialidad y privacidad WIC.</span>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>

          </div>
        )}

        {/* ---------------------------------------------------- */}
        {/* PANEL ADMINISTRATIVO WIC (MAQUETAS 08, 09 Y 10)       */}
        {/* ---------------------------------------------------- */}
        {activeTab === 'login' && (
          isLoggedIn ? (
            <div style={{ backgroundColor: '#FAF8FC', minHeight: '100vh', display: 'flex' }}>
              {/* SIDEBAR LATERAL (ALINEADO CON PALETA Y ESTÉTICA WIC) */}
              <aside style={{ 
                width: '270px', 
                backgroundColor: '#FFFFFF', 
                borderRight: '1px solid rgba(175, 29, 170, 0.12)', 
                padding: '1.75rem 1.25rem',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                flexShrink: 0,
                boxShadow: '4px 0 24px rgba(10, 17, 40, 0.03)'
              }}>
                <div>
                  {/* LOGO E INDICADOR BIENVENIDO A TU ADMIN PORTAL */}
                  <div style={{ marginBottom: '2.5rem', padding: '0.25rem 0.5rem' }}>
                    <span style={{ color: '#af1daa', fontSize: '0.68rem', fontWeight: '800', letterSpacing: '1.5px', textTransform: 'uppercase', display: 'block', marginBottom: '0.4rem' }}>
                      WIC COLOMBIA
                    </span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                      <div style={{ backgroundColor: '#af1daa', color: '#FFF', padding: '0.45rem', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 12px rgba(175, 29, 170, 0.3)' }}>
                        <Building2 size={18} />
                      </div>
                      <div>
                        <span style={{ color: '#1E1B4B', fontSize: '1.25rem', fontFamily: "'Montserrat', sans-serif", fontWeight: '800', display: 'block', lineHeight: '1.1' }}>
                          Admin Portal
                        </span>
                      </div>
                    </div>
                  </div>

                  <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    {/* BOTÓN DASHBOARD */}
                    <button 
                      onClick={() => setAdminSubTab('dashboard')}
                      style={{ 
                        display: 'flex', 
                        alignItems: 'center', 
                        gap: '0.75rem', 
                        width: '100%', 
                        padding: '0.75rem 1rem', 
                        backgroundColor: adminSubTab === 'dashboard' ? '#af1daa' : 'transparent', 
                        color: adminSubTab === 'dashboard' ? '#FFFFFF' : '#475569', 
                        border: 'none', 
                        borderRadius: '8px', 
                        fontWeight: '700',
                        fontSize: '0.85rem',
                        textAlign: 'left',
                        cursor: 'pointer',
                        boxShadow: adminSubTab === 'dashboard' ? '0 4px 14px rgba(175, 29, 170, 0.3)' : 'none',
                        transition: 'all 0.2s ease'
                      }}
                      onMouseEnter={(e) => { if (adminSubTab !== 'dashboard') { e.currentTarget.style.backgroundColor = 'rgba(175, 29, 170, 0.08)'; e.currentTarget.style.color = '#af1daa'; } }}
                      onMouseLeave={(e) => { if (adminSubTab !== 'dashboard') { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = '#475569'; } }}
                    >
                      <LayoutDashboard size={18} /> Dashboard
                    </button>

                    {/* BOTÓN MIEMBROS */}
                    <button 
                      onClick={() => setAdminSubTab('members-list')}
                      style={{ 
                        display: 'flex', 
                        alignItems: 'center', 
                        gap: '0.75rem', 
                        width: '100%', 
                        padding: '0.75rem 1rem', 
                        backgroundColor: adminSubTab === 'members-list' || adminSubTab === 'member-editor' ? '#af1daa' : 'transparent', 
                        color: adminSubTab === 'members-list' || adminSubTab === 'member-editor' ? '#FFFFFF' : '#475569', 
                        border: 'none', 
                        borderRadius: '8px', 
                        fontWeight: '700',
                        fontSize: '0.85rem',
                        textAlign: 'left',
                        cursor: 'pointer',
                        boxShadow: adminSubTab === 'members-list' || adminSubTab === 'member-editor' ? '0 4px 14px rgba(175, 29, 170, 0.3)' : 'none',
                        transition: 'all 0.2s ease'
                      }}
                      onMouseEnter={(e) => { if (adminSubTab !== 'members-list' && adminSubTab !== 'member-editor') { e.currentTarget.style.backgroundColor = 'rgba(175, 29, 170, 0.08)'; e.currentTarget.style.color = '#af1daa'; } }}
                      onMouseLeave={(e) => { if (adminSubTab !== 'members-list' && adminSubTab !== 'member-editor') { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = '#475569'; } }}
                    >
                      <Users size={18} /> Miembros
                    </button>

                    {/* BOTÓN BLOG */}
                    <button 
                      onClick={() => setAdminSubTab('blog-list')}
                      style={{ 
                        display: 'flex', 
                        alignItems: 'center', 
                        gap: '0.75rem', 
                        width: '100%', 
                        padding: '0.75rem 1rem', 
                        backgroundColor: adminSubTab === 'blog-list' || adminSubTab === 'blog-editor' ? '#af1daa' : 'transparent', 
                        color: adminSubTab === 'blog-list' || adminSubTab === 'blog-editor' ? '#FFFFFF' : '#475569', 
                        border: 'none', 
                        borderRadius: '8px', 
                        fontWeight: '700',
                        fontSize: '0.85rem',
                        textAlign: 'left',
                        cursor: 'pointer',
                        boxShadow: adminSubTab === 'blog-list' || adminSubTab === 'blog-editor' ? '0 4px 14px rgba(175, 29, 170, 0.3)' : 'none',
                        transition: 'all 0.2s ease'
                      }}
                      onMouseEnter={(e) => { if (adminSubTab !== 'blog-list' && adminSubTab !== 'blog-editor') { e.currentTarget.style.backgroundColor = 'rgba(175, 29, 170, 0.08)'; e.currentTarget.style.color = '#af1daa'; } }}
                      onMouseLeave={(e) => { if (adminSubTab !== 'blog-list' && adminSubTab !== 'blog-editor') { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = '#475569'; } }}
                    >
                      <BookOpen size={18} /> Blog
                    </button>

                    {/* BOTÓN SOLICITUDES */}
                    <button 
                      onClick={() => {
                        setAdminSubTab('solicitudes');
                        refreshSolicitudes();
                      }}
                      style={{ 
                        display: 'flex', 
                        alignItems: 'center', 
                        justifyContent: 'space-between',
                        gap: '0.75rem', 
                        width: '100%', 
                        padding: '0.75rem 1rem', 
                        backgroundColor: adminSubTab === 'solicitudes' ? '#af1daa' : 'transparent', 
                        color: adminSubTab === 'solicitudes' ? '#FFFFFF' : '#475569', 
                        border: 'none', 
                        borderRadius: '8px', 
                        fontWeight: '700',
                        fontSize: '0.85rem',
                        textAlign: 'left',
                        cursor: 'pointer',
                        boxShadow: adminSubTab === 'solicitudes' ? '0 4px 14px rgba(175, 29, 170, 0.3)' : 'none',
                        transition: 'all 0.2s ease'
                      }}
                      onMouseEnter={(e) => { if (adminSubTab !== 'solicitudes') { e.currentTarget.style.backgroundColor = 'rgba(175, 29, 170, 0.08)'; e.currentTarget.style.color = '#af1daa'; } }}
                      onMouseLeave={(e) => { if (adminSubTab !== 'solicitudes') { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = '#475569'; } }}
                    >
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.75rem' }}>
                        <Inbox size={18} /> Solicitudes
                      </span>
                      {solicitudesList.filter(s => s.estado === 'pendiente').length > 0 && (
                        <span style={{
                          backgroundColor: adminSubTab === 'solicitudes' ? '#FFFFFF' : '#af1daa',
                          color: adminSubTab === 'solicitudes' ? '#af1daa' : '#FFFFFF',
                          fontSize: '0.7rem',
                          fontWeight: '800',
                          padding: '0.12rem 0.5rem',
                          borderRadius: '9999px',
                          minWidth: '20px',
                          textAlign: 'center'
                        }}>
                          {solicitudesList.filter(s => s.estado === 'pendiente').length}
                        </span>
                      )}
                    </button>
                  </nav>
                </div>

                <div style={{ borderTop: '1px solid rgba(175, 29, 170, 0.12)', paddingTop: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                  <button 
                    onClick={() => {
                      setActiveTab('inicio');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    style={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      gap: '0.75rem', 
                      width: '100%', 
                      padding: '0.65rem 0.85rem', 
                      backgroundColor: 'rgba(175, 29, 170, 0.06)', 
                      color: '#af1daa', 
                      border: '1px solid rgba(175, 29, 170, 0.2)', 
                      borderRadius: '8px',
                      fontWeight: '700',
                      fontSize: '0.82rem',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(175, 29, 170, 0.12)'}
                    onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'rgba(175, 29, 170, 0.06)'}
                  >
                    <Globe size={16} /> Ver Web Pública
                  </button>

                  <a 
                    href="https://wa.me/51913330912?text=Hola%2C%20necesito%20soporte%20t%C3%A9cnico%20en%20la%20Intranet%20de%20WIC%20Colombia"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      gap: '0.75rem', 
                      width: '100%', 
                      padding: '0.55rem 0.85rem', 
                      backgroundColor: 'transparent', 
                      color: '#64748B', 
                      border: 'none', 
                      borderRadius: '8px',
                      fontWeight: '600',
                      fontSize: '0.82rem',
                      cursor: 'pointer',
                      textDecoration: 'none',
                      transition: 'all 0.2s ease'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.color = '#af1daa'}
                    onMouseLeave={(e) => e.currentTarget.style.color = '#64748B'}
                  >
                    <HelpCircle size={16} /> Soporte Técnico
                  </a>

                  <button 
                    onClick={handleLogout}
                    style={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      gap: '0.75rem', 
                      width: '100%', 
                      padding: '0.55rem 0.85rem', 
                      backgroundColor: 'transparent', 
                      color: '#EF4444', 
                      border: 'none', 
                      borderRadius: '8px',
                      fontWeight: '700',
                      fontSize: '0.82rem',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#FEE2E2'}
                    onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                  >
                    <LogOut size={16} /> Cerrar Sesión
                  </button>
                </div>
              </aside>

              {/* CONTENIDO PRINCIPAL SEGÚN SUBTAB */}
              <main style={{ flex: 1, padding: '2.5rem 3rem', overflowY: 'auto' }}>
                
                {/* VISTA 4: LISTADO DE MIEMBROS (ADMIN PORTAL WIC) */}
                {adminSubTab === 'members-list' && (
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
                      <div>
                        <h1 style={{ color: '#1E1B4B', fontSize: '2.5rem', fontFamily: "'Montserrat', sans-serif", fontWeight: '800', marginBottom: '0.25rem' }}>
                          Miembros
                        </h1>
                        <p style={{ color: '#64748B', fontSize: '0.95rem' }}>
                          Directorio de abogadas y líderes de cumplimiento en WIC Colombia.
                        </p>
                      </div>
                      <button 
                        className="btn btn-fuchsia"
                        onClick={() => {
                          setEditingMember(null);
                          setMemberPhoto(null);
                          setMemberTags(['Compliance Bancario', 'Ley de Protección de Datos', 'Fintech']);
                          setMemberIsFounder(false);
                          setNewTagInput('');
                          setIsAddingTag(false);
                          setAdminSubTab('member-editor');
                        }}
                        style={{ fontSize: '0.85rem', padding: '0.75rem 1.5rem', backgroundColor: '#af1daa', fontWeight: '700', letterSpacing: '0.5px', borderRadius: '8px' }}
                      >
                        + NUEVO MIEMBRO
                      </button>
                    </div>

                    {/* TARJETAS DE MÉTRICAS COMPONENTES MIEMBROS (100% REALES) */}
                    {(() => {
                      const completeCount = membersList.filter(m => Boolean(m.name && m.role && m.photo && m.complianceExperience && m.linkedin)).length;
                      const completePct = membersList.length > 0 ? Math.round((completeCount / membersList.length) * 100) : 0;
                      const activeAreasCount = new Set(membersList.flatMap(m => m.tags || []).filter(Boolean)).size;
                      return (
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '2rem', backgroundColor: '#FFFFFF', padding: '1.5rem 1.75rem', borderRadius: '12px', border: '1px solid rgba(175, 29, 170, 0.12)', boxShadow: '0 4px 16px rgba(175, 29, 170, 0.04)' }}>
                          <div style={{ paddingRight: '1rem', borderRight: '1px solid #E2E8F0' }}>
                            <span style={{ color: '#64748B', fontSize: '0.7rem', fontWeight: '800', letterSpacing: '0.5px' }}>TOTAL MIEMBROS</span>
                            <h2 style={{ fontSize: '2.2rem', color: '#af1daa', marginTop: '0.25rem', marginBottom: 0, fontWeight: '800', fontFamily: "'Montserrat', sans-serif" }}>{membersList.length}</h2>
                          </div>
                          <div style={{ paddingRight: '1rem', borderRight: '1px solid #E2E8F0', paddingLeft: '0.5rem' }}>
                            <span style={{ color: '#64748B', fontSize: '0.7rem', fontWeight: '800', letterSpacing: '0.5px' }}>FUNDADORAS ACTIVAS</span>
                            <h2 style={{ fontSize: '2.2rem', color: '#1E1B4B', marginTop: '0.25rem', marginBottom: 0, fontWeight: '800', fontFamily: "'Montserrat', sans-serif" }}>{membersList.filter(m => m.isFoundingMember).length}</h2>
                          </div>
                          <div style={{ paddingRight: '1rem', borderRight: '1px solid #E2E8F0', paddingLeft: '0.5rem' }}>
                            <span style={{ color: '#64748B', fontSize: '0.7rem', fontWeight: '800', letterSpacing: '0.5px' }}>PERFILES COMPLETOS</span>
                            <h2 style={{ fontSize: '2.2rem', color: '#15803D', marginTop: '0.25rem', marginBottom: 0, fontWeight: '800', fontFamily: "'Montserrat', sans-serif" }}>{completePct}%</h2>
                          </div>
                          <div style={{ paddingLeft: '0.5rem' }}>
                            <span style={{ color: '#af1daa', fontSize: '0.7rem', fontWeight: '800', letterSpacing: '0.5px' }}>ESPECIALIDADES ACTIVAS</span>
                            <h2 style={{ fontSize: '2.2rem', color: '#af1daa', marginTop: '0.25rem', marginBottom: 0, fontWeight: '800', fontFamily: "'Montserrat', sans-serif" }}>{activeAreasCount}</h2>
                          </div>
                        </div>
                      );
                    })()}

                    {/* TABLA DE MIEMBROS */}
                    <div style={{ backgroundColor: '#FFFFFF', borderRadius: '12px', border: '1px solid rgba(175, 29, 170, 0.12)', overflow: 'hidden', boxShadow: '0 4px 16px rgba(175, 29, 170, 0.04)' }}>
                      <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.85rem' }}>
                        <thead>
                          <tr style={{ backgroundColor: '#FAF5FF', borderBottom: '1px solid rgba(175, 29, 170, 0.12)', color: '#64748B', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                            <th style={{ padding: '1rem 1.25rem' }}>MIEMBRO</th>
                            <th style={{ padding: '1rem 0.85rem' }}>ESTADO</th>
                            <th style={{ padding: '1rem 0.85rem' }}>FECHA</th>
                            <th style={{ padding: '1rem 1.25rem', textAlign: 'right' }}>ACCIONES</th>
                          </tr>
                        </thead>
                        <tbody>
                          {membersList.map((member, index) => {
                            const isConfirmingDelete = confirmDeleteMemberId === member.id;
                            const isDeletingThis = deletingItemId === member.id;
                            return (
                            <tr
                              key={member.id || index}
                              style={{
                                backgroundColor: isConfirmingDelete ? '#FEF2F2' : 'transparent',
                                borderBottom: isConfirmingDelete ? '1px solid #FECACA' : '1px solid #F1F5F9',
                                transition: 'all 0.2s ease'
                              }}
                              onMouseEnter={(e) => { if (!isConfirmingDelete) e.currentTarget.style.backgroundColor = 'rgba(175, 29, 170, 0.02)'; }}
                              onMouseLeave={(e) => { if (!isConfirmingDelete) e.currentTarget.style.backgroundColor = 'transparent'; }}
                            >
                              <td style={{ padding: '1rem 1.25rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                <img src={member.photo} alt={member.name} style={{ width: '46px', height: '46px', borderRadius: '8px', objectFit: 'cover', border: isConfirmingDelete ? '2px solid #EF4444' : '1px solid #E2E8F0' }} />
                                <div>
                                  <div style={{ fontWeight: '700', color: isConfirmingDelete ? '#991B1B' : '#1E1B4B', fontSize: '0.95rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    {member.name}
                                    {member.isFoundingMember && (
                                      <span style={{ 
                                        background: 'linear-gradient(135deg, #1E293B 0%, #475569 100%)', 
                                        color: '#F8FAFC', 
                                        padding: '0.15rem 0.55rem', 
                                        borderRadius: '9999px', 
                                        fontSize: '0.65rem', 
                                        fontWeight: '800', 
                                        letterSpacing: '0.5px',
                                        border: '1px solid #94A3B8'
                                      }}>
                                        ★ FUNDADORA VIP
                                      </span>
                                    )}
                                  </div>
                                  <div style={{ color: isConfirmingDelete ? '#DC2626' : '#af1daa', fontSize: '0.75rem', fontWeight: '600', textTransform: 'uppercase' }}>{member.role}</div>
                                </div>
                              </td>
                              {isConfirmingDelete ? (
                                <td colSpan={3} style={{ padding: '0.85rem 1.25rem', textAlign: 'right' }}>
                                  <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'flex-end', gap: '0.75rem', flexWrap: 'wrap' }}>
                                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: '#B91C1C', fontWeight: '700', fontSize: '0.82rem' }}>
                                      <AlertTriangle size={16} style={{ color: '#DC2626', flexShrink: 0 }} />
                                      ¿Seguro que quieres eliminar este miembro?
                                    </span>
                                    <button
                                      type="button"
                                      disabled={isDeletingThis}
                                      onClick={() => setConfirmDeleteMemberId(null)}
                                      style={{
                                        padding: '0.42rem 0.9rem',
                                        backgroundColor: '#FFFFFF',
                                        color: '#475569',
                                        border: '1px solid #CBD5E1',
                                        borderRadius: '6px',
                                        fontSize: '0.76rem',
                                        fontWeight: '700',
                                        cursor: 'pointer'
                                      }}
                                    >
                                      Cancelar
                                    </button>
                                    <button
                                      type="button"
                                      disabled={isDeletingThis}
                                      onClick={async () => {
                                        setDeletingItemId(member.id);
                                        try {
                                          await deleteSocia(member.db_id || member.slug || member.id);
                                          const fresh = await getSocias();
                                          setMembersList(fresh);
                                          setConfirmDeleteMemberId(null);
                                          showAdminToast('Miembro eliminado', `El perfil de ${member.name} fue retirado del directorio.`, 'success');
                                        } catch (err) {
                                          console.error("Error al eliminar socia en servidor:", err);
                                          showAdminToast('No se pudo eliminar el perfil', err instanceof Error ? err.message : 'Error de conexión con el servidor.', 'error');
                                        } finally {
                                          setDeletingItemId(null);
                                        }
                                      }}
                                      style={{
                                        padding: '0.42rem 0.95rem',
                                        backgroundColor: '#DC2626',
                                        color: '#FFFFFF',
                                        border: 'none',
                                        borderRadius: '6px',
                                        fontSize: '0.76rem',
                                        fontWeight: '700',
                                        cursor: isDeletingThis ? 'wait' : 'pointer',
                                        display: 'inline-flex',
                                        alignItems: 'center',
                                        gap: '0.35rem',
                                        boxShadow: '0 4px 12px rgba(220, 38, 38, 0.3)'
                                      }}
                                    >
                                      <Trash2 size={14} /> {isDeletingThis ? 'Eliminando...' : 'Sí, eliminar'}
                                    </button>
                                  </div>
                                </td>
                              ) : (
                                <>
                                  <td style={{ padding: '1rem 0.85rem' }}>
                                    <span style={{ color: '#166534', backgroundColor: 'rgba(34, 197, 94, 0.1)', padding: '0.25rem 0.65rem', borderRadius: '9999px', fontSize: '0.72rem', fontWeight: '700', letterSpacing: '0.5px', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                                      <span style={{ width: '6px', height: '6px', backgroundColor: '#22C55E', borderRadius: '50%' }} />
                                      PUBLICADO
                                    </span>
                                  </td>
                                  <td style={{ padding: '1rem 0.85rem', color: '#64748B', fontSize: '0.82rem', fontWeight: '600' }}>
                                    {formatShortDateEs(member.createdAt)}
                                  </td>
                                  <td style={{ padding: '1rem 1.25rem', textAlign: 'right' }}>
                                    <div style={{ display: 'inline-flex', gap: '0.85rem', color: '#64748B' }}>
                                      <span onClick={() => {
                                        setEditingMember(member);
                                        setMemberPhoto(member.photo);
                                        setMemberTags(member.tags && member.tags.length > 0 ? [...member.tags] : ['Compliance']);
                                        setMemberIsFounder(!!member.isFoundingMember);
                                        setNewTagInput('');
                                        setIsAddingTag(false);
                                        setAdminSubTab('member-editor');
                                      }} title="Editar" style={{ cursor: 'pointer', transition: 'color 0.15s ease' }} onMouseEnter={(e) => e.currentTarget.style.color = '#af1daa'} onMouseLeave={(e) => e.currentTarget.style.color = '#64748B'}><Edit2 size={16} /></span>
                                      <span onClick={() => setSelectedMember(member)} title="Ver Perfil" style={{ cursor: 'pointer', transition: 'color 0.15s ease' }} onMouseEnter={(e) => e.currentTarget.style.color = '#af1daa'} onMouseLeave={(e) => e.currentTarget.style.color = '#64748B'}><Eye size={16} /></span>
                                      <span onClick={() => setConfirmDeleteMemberId(member.id)} title="Eliminar" style={{ cursor: 'pointer', transition: 'color 0.15s ease' }} onMouseEnter={(e) => e.currentTarget.style.color = '#EF4444'} onMouseLeave={(e) => e.currentTarget.style.color = '#64748B'}><Trash2 size={16} /></span>
                                    </div>
                                  </td>
                                </>
                              )}
                            </tr>
                            );
                          })}
                        </tbody>
                      </table>

                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem 1.25rem', borderTop: '1px solid #F1F5F9', color: '#94A3B8', fontSize: '0.75rem' }}>
                        <span>MOSTRANDO {membersList.length} DE {membersList.length} MIEMBROS</span>
                        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', color: '#af1daa', fontWeight: '700' }}>
                          <span style={{ color: '#af1daa', textDecoration: 'underline' }}>01</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* VISTA 5: EDITAR / PERFIL DEL MIEMBRO (SEGÚN MAQUETA IMAGEN USUARIO: PERFIL DEL MIEMBRO) */}
                {adminSubTab === 'member-editor' && (
                  <div>
                    {/* BREADCRUMB, BOTÓN VOLVER & ACCIONES SUPERIORES */}
                    <button 
                      onClick={() => setAdminSubTab('members-list')} 
                      style={{ 
                        background: 'none', 
                        border: 'none', 
                        color: '#af1daa', 
                        fontSize: '0.9rem', 
                        fontWeight: '700', 
                        cursor: 'pointer', 
                        marginBottom: '0.75rem', 
                        display: 'flex', 
                        alignItems: 'center', 
                        gap: '0.4rem' 
                      }}
                    >
                      ← Volver al Listado de Miembros
                    </button>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                      <div>
                        <span style={{ color: '#64748B', fontSize: '0.75rem', fontWeight: '700', letterSpacing: '0.5px', textTransform: 'uppercase' }}>
                          DIRECTORIO &gt; <span style={{ color: '#af1daa' }}>EDITAR PERFIL</span>
                        </span>
                        <h1 style={{ color: '#af1daa', fontSize: '2.8rem', fontFamily: "'Montserrat', sans-serif", fontWeight: '700', marginTop: '0.2rem' }}>
                          Perfil del Miembro
                        </h1>
                      </div>
                      <div style={{ display: 'flex', gap: '1rem' }}>
                        <button 
                          onClick={() => {
                            if (editingMember && editingMember.id) {
                              setConfirmDeleteInEditor(true);
                            } else {
                              setAdminSubTab('members-list');
                            }
                          }}
                          style={{ 
                            padding: '0.75rem 1.25rem', 
                            backgroundColor: confirmDeleteInEditor ? '#FEF2F2' : '#FFFFFF', 
                            color: confirmDeleteInEditor ? '#DC2626' : '#af1daa', 
                            border: confirmDeleteInEditor ? '1px solid #DC2626' : '1px solid #af1daa', 
                            borderRadius: '4px', 
                            fontWeight: '700', 
                            fontSize: '0.8rem',
                            letterSpacing: '0.5px',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem'
                          }}
                        >
                          <Trash2 size={16} /> ELIMINAR MIEMBRO
                        </button>
                        <button 
                          disabled={isSavingMember || isUploadingMemberPhoto}
                          onClick={async () => {
                            if (isSavingMember) return;
                            const nameInput = (document.getElementById('input-member-name') as HTMLInputElement)?.value;
                            const roleInput = (document.getElementById('input-member-role') as HTMLInputElement)?.value;
                            const bioInput = (document.getElementById('input-member-bio') as HTMLTextAreaElement)?.value;
                            const linkedinInput = (document.getElementById('input-member-linkedin') as HTMLInputElement)?.value;

                            const newName = (nameInput || (editingMember ? editingMember.name : '')).trim();
                            if (!newName) {
                              showAdminToast('Falta el nombre completo', 'Por favor ingresa el nombre de la socia antes de guardar.', 'error');
                              return;
                            }

                            const newRole = (roleInput || (editingMember ? editingMember.role : 'SOCIA AFILIADA')).trim();
                            const newBio = (bioInput || (editingMember ? (editingMember.complianceExperience || '') : 'Perfil en actualización...')).trim();
                            const newLinkedin = (linkedinInput || (editingMember ? editingMember.linkedin : 'https://linkedin.com')).trim();
                            let finalPhoto = memberPhoto || (editingMember ? editingMember.photo : '/Fotos/Miembros/ADRIANA PATRICIA GOMEZ BARAJAS.webp');
                            const finalTags = memberTags.length > 0 ? [...memberTags] : ['Compliance'];

                            setIsSavingMember(true);
                            try {
                              // Si la foto aún está en base64, subirla primero al servidor para obtener su URL pública permanente
                              if (finalPhoto.startsWith('data:image/')) {
                                finalPhoto = await uploadImageToServer(finalPhoto, 'socias');
                                setMemberPhoto(finalPhoto);
                              }
                              finalPhoto = buildImageUrlWithMeta(finalPhoto, memberPhotoPos.x, memberPhotoPos.y);

                              const isNewMember = !editingMember;
                              const nowIso = new Date().toISOString();
                              const targetId = editingMember?.id || `new-${Date.now()}`;
                              const memberPayload: Member = {
                                id: targetId,
                                db_id: editingMember?.db_id,
                                slug: editingMember?.slug,
                                name: newName.toUpperCase(),
                                role: newRole.toUpperCase(),
                                sector: editingMember?.sector || 'COMPLIANCE & GOBIERNO CORPORATIVO',
                                currentCargo: newRole,
                                complianceExperience: newBio,
                                profession: editingMember?.profession || 'ABOGADA',
                                academicBg: editingMember?.academicBg || ['Especialista en Compliance'],
                                workBg: editingMember?.workBg || [newRole],
                                linkedin: newLinkedin,
                                photo: finalPhoto,
                                tags: finalTags,
                                isFoundingMember: memberIsFounder,
                                createdAt: editingMember?.createdAt || nowIso,
                                updatedAt: nowIso,
                              };

                              await saveSocia(memberPayload, { isNew: isNewMember });
                              const freshSocias = await getSocias();
                              setMembersList(freshSocias);

                              showAdminToast(
                                isNewMember ? '¡Se subió el perfil exitosamente!' : '¡Perfil actualizado exitosamente!',
                                `${newName.toUpperCase()} ya está guardada de forma permanente en la base de datos de WIC.`,
                                'success'
                              );
                              setAdminSubTab('members-list');
                            } catch (err) {
                              console.error("Error al persistir socia en MySQL:", err);
                              showAdminToast(
                                'Error al guardar en la base de datos',
                                err instanceof Error ? err.message : 'No se pudo conectar con el servidor. Intenta nuevamente.',
                                'error'
                              );
                            } finally {
                              setIsSavingMember(false);
                            }
                          }}
                          style={{ 
                            padding: '0.75rem 1.5rem', 
                            backgroundColor: (isSavingMember || isUploadingMemberPhoto) ? '#94A3B8' : '#af1daa', 
                            color: '#FFFFFF', 
                            border: 'none', 
                            borderRadius: '4px', 
                            fontWeight: '700', 
                            fontSize: '0.8rem',
                            letterSpacing: '0.5px',
                            cursor: (isSavingMember || isUploadingMemberPhoto) ? 'wait' : 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem'
                          }}
                        >
                          <Save size={16} /> {isUploadingMemberPhoto ? 'SUBIENDO FOTO...' : isSavingMember ? 'GUARDANDO...' : 'GUARDAR CAMBIOS'}
                        </button>
                      </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: '2rem', alignItems: 'start' }}>
                      
                      {/* COLUMNA IZQUIERDA: FORMULARIO PERFIL DE MIEMBRO */}
                      <div style={{
                        backgroundColor: confirmDeleteInEditor ? '#FEF2F2' : '#FFFFFF',
                        borderRadius: '8px',
                        padding: '2rem',
                        border: confirmDeleteInEditor ? '1.5px solid #EF4444' : '1px solid #E2E8F0',
                        boxShadow: confirmDeleteInEditor ? '0 8px 25px rgba(220, 38, 38, 0.12)' : 'none',
                        transition: 'all 0.25s ease'
                      }}>
                        {confirmDeleteInEditor && editingMember && (
                          <div style={{
                            backgroundColor: '#FEE2E2',
                            border: '1px solid #FCA5A5',
                            borderRadius: '8px',
                            padding: '1rem 1.25rem',
                            marginBottom: '1.75rem',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: '1rem',
                            flexWrap: 'wrap'
                          }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', color: '#991B1B', fontWeight: '700', fontSize: '0.88rem' }}>
                              <AlertTriangle size={20} style={{ color: '#DC2626', flexShrink: 0 }} />
                              <span>¿Seguro que quieres eliminar a <strong>{editingMember.name}</strong>? Esta acción es permanente.</span>
                            </div>
                            <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'center' }}>
                              <button
                                type="button"
                                disabled={deletingItemId === editingMember.id}
                                onClick={() => setConfirmDeleteInEditor(false)}
                                style={{
                                  padding: '0.45rem 1rem',
                                  backgroundColor: '#FFFFFF',
                                  color: '#475569',
                                  border: '1px solid #CBD5E1',
                                  borderRadius: '6px',
                                  fontSize: '0.78rem',
                                  fontWeight: '700',
                                  cursor: 'pointer'
                                }}
                              >
                                Cancelar
                              </button>
                              <button
                                type="button"
                                disabled={deletingItemId === editingMember.id}
                                onClick={async () => {
                                  setDeletingItemId(editingMember.id);
                                  try {
                                    await deleteSocia(editingMember.db_id || editingMember.slug || editingMember.id);
                                    const fresh = await getSocias();
                                    setMembersList(fresh);
                                    setConfirmDeleteInEditor(false);
                                    showAdminToast('Miembro eliminado exitosamente', `El perfil de ${editingMember.name} fue eliminado de la base de datos.`, 'success');
                                    setAdminSubTab('members-list');
                                  } catch (err) {
                                    console.error("Error al eliminar socia en servidor:", err);
                                    showAdminToast('No se pudo eliminar el miembro', err instanceof Error ? err.message : 'Error de conexión con la base de datos.', 'error');
                                  } finally {
                                    setDeletingItemId(null);
                                  }
                                }}
                                style={{
                                  padding: '0.45rem 1.05rem',
                                  backgroundColor: '#DC2626',
                                  color: '#FFFFFF',
                                  border: 'none',
                                  borderRadius: '6px',
                                  fontSize: '0.78rem',
                                  fontWeight: '700',
                                  cursor: deletingItemId === editingMember.id ? 'wait' : 'pointer',
                                  display: 'inline-flex',
                                  alignItems: 'center',
                                  gap: '0.35rem',
                                  boxShadow: '0 4px 12px rgba(220, 38, 38, 0.3)'
                                }}
                              >
                                <Trash2 size={14} /> {deletingItemId === editingMember.id ? 'Eliminando...' : 'Sí, eliminar'}
                              </button>
                            </div>
                          </div>
                        )}
                        
                        <div style={{ display: 'grid', gridTemplateColumns: '140px 1fr', gap: '1.5rem', marginBottom: '2rem' }}>
                          {/* FOTO CON ARRASTRE INTERACTIVO PARA ENCUADRE Y BOTONES FLOTANTES */}
                          <div
                            onPointerDown={(e) => {
                              if (!memberPhoto) return;
                              if ((e.target as HTMLElement).closest('label, button, input')) return;
                              e.currentTarget.setPointerCapture(e.pointerId);
                              setIsDraggingMemberPhoto(true);
                              setMemberDragOrigin({
                                clientX: e.clientX,
                                clientY: e.clientY,
                                startX: memberPhotoPos.x,
                                startY: memberPhotoPos.y,
                              });
                            }}
                            onPointerMove={(e) => {
                              if (!isDraggingMemberPhoto || !memberDragOrigin) return;
                              const rect = e.currentTarget.getBoundingClientRect();
                              const dx = ((e.clientX - memberDragOrigin.clientX) / Math.max(rect.width, 1)) * 100;
                              const dy = ((e.clientY - memberDragOrigin.clientY) / Math.max(rect.height, 1)) * 100;
                              setMemberPhotoPos({
                                x: Math.max(0, Math.min(100, Math.round(memberDragOrigin.startX - dx))),
                                y: Math.max(0, Math.min(100, Math.round(memberDragOrigin.startY - dy))),
                              });
                            }}
                            onPointerUp={() => {
                              setIsDraggingMemberPhoto(false);
                              setMemberDragOrigin(null);
                            }}
                            onPointerCancel={() => {
                              setIsDraggingMemberPhoto(false);
                              setMemberDragOrigin(null);
                            }}
                            style={{ 
                              width: '140px', 
                              height: '160px', 
                              backgroundColor: '#F1F5F9', 
                              borderRadius: '8px', 
                              overflow: 'hidden',
                              border: isDraggingMemberPhoto ? '2px solid #af1daa' : '1px solid #E2E8F0',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              position: 'relative',
                              boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
                              cursor: memberPhoto ? (isDraggingMemberPhoto ? 'grabbing' : 'grab') : 'default',
                              userSelect: 'none',
                              touchAction: 'none'
                            }}
                          >
                            {memberPhoto ? (
                              <>
                                <img
                                  src={memberPhoto}
                                  alt="Foto Miembro"
                                  draggable={false}
                                  style={{
                                    width: '100%',
                                    height: '100%',
                                    objectFit: 'cover',
                                    objectPosition: `${memberPhotoPos.x}% ${memberPhotoPos.y}%`,
                                    pointerEvents: 'none'
                                  }}
                                />
                                <div style={{
                                  position: 'absolute',
                                  bottom: '6px',
                                  left: '6px',
                                  right: '6px',
                                  backgroundColor: 'rgba(10, 17, 40, 0.68)',
                                  color: '#FFFFFF',
                                  fontSize: '0.62rem',
                                  fontWeight: '700',
                                  padding: '3px 6px',
                                  borderRadius: '6px',
                                  textAlign: 'center',
                                  pointerEvents: 'none'
                                }}>
                                  ✥ Arrastra para mover
                                </div>
                              </>
                            ) : (
                              <div style={{ textAlign: 'center', color: '#94A3B8', padding: '0.5rem' }}>
                                <Users size={36} style={{ margin: '0 auto 0.25rem' }} />
                                <span style={{ fontSize: '0.75rem', fontWeight: '600' }}>Sin Foto</span>
                              </div>
                            )}

                            {/* BOTONES FLOTANTES SOBRE LA FOTO */}
                            <div style={{ 
                              position: 'absolute', 
                              top: '8px', 
                              right: '8px', 
                              display: 'flex', 
                              gap: '4px', 
                              backgroundColor: 'rgba(0, 0, 0, 0.45)', 
                              backdropFilter: 'blur(4px)',
                              padding: '4px 6px', 
                              borderRadius: '20px' 
                            }}>
                              <label title="Cambiar Foto" style={{ color: '#FFFFFF', cursor: 'pointer', display: 'flex', alignItems: 'center', padding: '2px' }}>
                                <Camera size={15} />
                                <input 
                                  type="file" 
                                  accept="image/*" 
                                  style={{ display: 'none' }} 
                                  onChange={async (e) => {
                                    if (e.target.files && e.target.files[0]) {
                                      setIsUploadingMemberPhoto(true);
                                      try {
                                        const file = e.target.files[0];
                                        const opt = await optimizeImageForWeb(file, { maxWidth: 800, maxHeight: 800, quality: 0.82 });
                                        setMemberPhoto(opt.base64);
                                        const serverUrl = await uploadImageToServer(opt.base64, 'socias');
                                        setMemberPhoto(serverUrl);
                                      } catch (err) {
                                        console.error('Error al optimizar/subir foto de socia:', err);
                                        showAdminToast('Error al subir la fotografía', 'Verifica tu conexión e intenta cargar la imagen nuevamente.', 'error');
                                      } finally {
                                        setIsUploadingMemberPhoto(false);
                                      }
                                    }
                                  }}
                                />
                              </label>

                              {memberPhoto && (
                                <button 
                                  type="button"
                                  title="Quitar Foto"
                                  onClick={() => setMemberPhoto(null)}
                                  style={{ 
                                    background: 'none', 
                                    border: 'none', 
                                    color: '#FF6B6B', 
                                    cursor: 'pointer', 
                                    display: 'flex', 
                                    alignItems: 'center', 
                                    padding: '2px' 
                                  }}
                                >
                                  <Trash2 size={15} />
                                </button>
                              )}
                            </div>
                          </div>

                          <div>
                            {/* NOMBRE COMPLETO */}
                            <div style={{ marginBottom: '1.25rem' }}>
                              <label style={{ display: 'block', color: '#64748B', fontSize: '0.7rem', fontWeight: '700', letterSpacing: '0.5px', marginBottom: '0.3rem' }}>
                                NOMBRE COMPLETO
                              </label>
                              <input 
                                id="input-member-name"
                                key={editingMember ? editingMember.name : 'new-member-name'}
                                type="text" 
                                placeholder="Ej. Dra. Elena Valenzuela"
                                defaultValue={editingMember ? editingMember.name : ''}
                                style={{ width: '100%', padding: '0.75rem', border: '1px solid #E2E8F0', borderRadius: '4px', fontSize: '1.3rem', fontFamily: "'Montserrat', sans-serif", fontWeight: '700', color: '#1E1B4B', outline: 'none' }}
                              />
                            </div>

                            {/* CARGO / TÍTULO */}
                            <div>
                              <label style={{ display: 'block', color: '#64748B', fontSize: '0.7rem', fontWeight: '700', letterSpacing: '0.5px', marginBottom: '0.3rem' }}>
                                CARGO / TÍTULO
                              </label>
                              <input 
                                id="input-member-role"
                                key={editingMember ? editingMember.role : 'new-member-role'}
                                type="text" 
                                placeholder="Ej. Directora de Cumplimiento Normativo"
                                defaultValue={editingMember ? editingMember.role : ''}
                                style={{ width: '100%', padding: '0.75rem', border: '1px solid #E2E8F0', borderRadius: '4px', fontSize: '1rem', color: '#af1daa', outline: 'none' }}
                              />
                            </div>
                          </div>
                        </div>

                        {/* DESCRIPCIÓN */}
                        <div style={{ marginBottom: '2rem' }}>
                          <label style={{ display: 'block', color: '#64748B', fontSize: '0.7rem', fontWeight: '700', letterSpacing: '0.5px', marginBottom: '0.4rem' }}>
                            DESCRIPCIÓN
                          </label>
                          <textarea 
                            id="input-member-bio"
                            key={editingMember ? (editingMember.id || editingMember.name) : 'new-member-bio'}
                            rows={5}
                            placeholder="Escribe aquí la trayectoria y perfil profesional..."
                            defaultValue={editingMember ? (editingMember.complianceExperience || '') : ''}
                            style={{ 
                              width: '100%', 
                              padding: '1rem', 
                              border: '1px solid #E2E8F0', 
                              borderRadius: '4px', 
                              fontSize: '0.95rem', 
                              color: '#334155', 
                              backgroundColor: '#f4f4f4',
                              lineHeight: '1.6',
                              fontFamily: 'inherit'
                            }}
                          />
                        </div>

                        {/* ÁREAS DE ESPECIALIDAD */}
                        <div>
                          <label style={{ display: 'block', color: '#64748B', fontSize: '0.7rem', fontWeight: '700', letterSpacing: '0.5px', marginBottom: '0.6rem' }}>
                            ÁREAS DE ESPECIALIDAD
                          </label>

                          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
                            {memberTags.map((tag, idx) => (
                              <div 
                                key={idx} 
                                style={{ 
                                  backgroundColor: '#f4f4f4', 
                                  color: '#af1daa', 
                                  padding: '0.4rem 0.85rem', 
                                  borderRadius: '4px', 
                                  fontSize: '0.8rem', 
                                  fontWeight: '700', 
                                  display: 'flex', 
                                  alignItems: 'center', 
                                  gap: '0.5rem', 
                                  border: '1px solid #e6affc' 
                                }}
                              >
                                <span>{tag}</span>
                                <span 
                                  onClick={() => setMemberTags(prev => prev.filter((_, i) => i !== idx))}
                                  title="Eliminar etiqueta" 
                                  style={{ cursor: 'pointer', opacity: 0.7, fontSize: '0.85rem', paddingLeft: '2px' }}
                                  onMouseEnter={(e) => (e.currentTarget.style.opacity = '1')}
                                  onMouseLeave={(e) => (e.currentTarget.style.opacity = '0.7')}
                                >
                                  ✕
                                </span>
                              </div>
                            ))}
                            {memberTags.length === 0 && (
                              <span style={{ color: '#94A3B8', fontSize: '0.8rem', fontStyle: 'italic' }}>
                                Sin etiquetas. Añade etiquetas para habilitar el filtrado en la web pública.
                              </span>
                            )}
                          </div>

                          {isAddingTag ? (
                            <div style={{ display: 'inline-flex', gap: '0.5rem', alignItems: 'center', backgroundColor: '#FAF5FF', padding: '0.4rem 0.6rem', borderRadius: '6px', border: '1px solid #e6affc' }}>
                              <input 
                                type="text"
                                placeholder="Nueva etiqueta (ej. Derecho Penal)..."
                                value={newTagInput}
                                onChange={(e) => setNewTagInput(e.target.value)}
                                onKeyDown={(e) => {
                                  if (e.key === 'Enter') {
                                    e.preventDefault();
                                    const trimmed = newTagInput.trim();
                                    if (trimmed && !memberTags.includes(trimmed)) {
                                      setMemberTags(prev => [...prev, trimmed]);
                                      setNewTagInput('');
                                      setIsAddingTag(false);
                                    }
                                  } else if (e.key === 'Escape') {
                                    setIsAddingTag(false);
                                    setNewTagInput('');
                                  }
                                }}
                                style={{
                                  padding: '0.35rem 0.6rem',
                                  fontSize: '0.8rem',
                                  border: '1px solid #af1daa',
                                  borderRadius: '4px',
                                  outline: 'none',
                                  color: '#1E1B4B'
                                }}
                                autoFocus
                              />
                              <button
                                type="button"
                                onClick={() => {
                                  const trimmed = newTagInput.trim();
                                  if (trimmed && !memberTags.includes(trimmed)) {
                                    setMemberTags(prev => [...prev, trimmed]);
                                  }
                                  setNewTagInput('');
                                  setIsAddingTag(false);
                                }}
                                style={{
                                  backgroundColor: '#af1daa',
                                  color: '#FFFFFF',
                                  border: 'none',
                                  padding: '0.35rem 0.75rem',
                                  borderRadius: '4px',
                                  fontSize: '0.75rem',
                                  fontWeight: '700',
                                  cursor: 'pointer'
                                }}
                              >
                                Añadir
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  setIsAddingTag(false);
                                  setNewTagInput('');
                                }}
                                style={{
                                  background: 'none',
                                  border: 'none',
                                  color: '#64748B',
                                  fontSize: '0.75rem',
                                  cursor: 'pointer',
                                  padding: '0.35rem'
                                }}
                              >
                                Cancelar
                              </button>
                            </div>
                          ) : (
                            <button 
                              type="button"
                              onClick={() => setIsAddingTag(true)}
                              style={{ 
                                background: 'none', 
                                border: '1px dashed #CBD5E1', 
                                padding: '0.4rem 0.85rem', 
                                borderRadius: '4px', 
                                fontSize: '0.8rem', 
                                color: '#64748B', 
                                fontWeight: '600', 
                                cursor: 'pointer',
                                transition: 'all 0.2s ease'
                              }}
                              onMouseEnter={(e) => {
                                e.currentTarget.style.borderColor = '#af1daa';
                                e.currentTarget.style.color = '#af1daa';
                              }}
                              onMouseLeave={(e) => {
                                e.currentTarget.style.borderColor = '#CBD5E1';
                                e.currentTarget.style.color = '#64748B';
                              }}
                            >
                              + Añadir Etiqueta
                            </button>
                          )}
                        </div>

                      </div>

                      {/* COLUMNA DERECHA: ESTADO DE CUENTA Y LINKEDIN */}
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        
                        {/* TARJETA ESTADO DE LA CUENTA */}
                        <div style={{ backgroundColor: '#FAF5FF', borderRadius: '8px', padding: '1.5rem', border: '1px solid #E2E8F0' }}>
                          <h3 style={{ color: '#1E1B4B', fontSize: '1.3rem', fontFamily: "'Montserrat', sans-serif", marginBottom: '1.25rem' }}>
                            Estado de la Cuenta
                          </h3>

                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                            <span style={{ color: '#64748B', fontSize: '0.7rem', fontWeight: '700' }}>ESTADO ACTUAL</span>
                            <span style={{ backgroundColor: '#DCFCE7', color: '#166534', padding: '0.2rem 0.65rem', borderRadius: '4px', fontSize: '0.75rem', fontWeight: '700' }}>
                              ACTIVO
                            </span>
                          </div>

                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem' }}>
                            <span style={{ color: '#64748B', fontSize: '0.7rem', fontWeight: '700' }}>FECHA DE ALTA</span>
                            <span style={{ color: '#1E1B4B', fontSize: '0.85rem', fontWeight: '700' }}>{formatShortDateEs(editingMember?.createdAt)}</span>
                          </div>

                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                            <span style={{ color: '#64748B', fontSize: '0.7rem', fontWeight: '700' }}>ÚLTIMA EDICIÓN</span>
                            <span style={{ color: '#1E1B4B', fontSize: '0.85rem', fontWeight: '700' }}>{formatLastEditedEs(editingMember?.updatedAt)}</span>
                          </div>

                          <div style={{ borderTop: '1px solid #E2E8F0', paddingTop: '1rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                            <input type="checkbox" defaultChecked id="vis" style={{ accentColor: '#af1daa', cursor: 'pointer', width: '18px', height: '18px' }} />
                            <label htmlFor="vis" style={{ color: '#1E1B4B', fontSize: '0.9rem', fontWeight: '600', cursor: 'pointer' }}>
                              Visibilidad Pública
                            </label>
                          </div>
                        </div>

                        {/* TARJETA DISTINCIÓN SOCIA FUNDADORA VIP (PLATINADA) */}
                        <div style={{ 
                          background: memberIsFounder 
                            ? 'linear-gradient(135deg, #0F172A 0%, #1E293B 50%, #334155 100%)' 
                            : '#FFFFFF', 
                          borderRadius: '8px', 
                          padding: '1.5rem', 
                          border: memberIsFounder ? '1px solid #94A3B8' : '1px solid #E2E8F0',
                          boxShadow: memberIsFounder ? '0 10px 25px -5px rgba(15, 23, 42, 0.35)' : 'none',
                          transition: 'all 0.3s ease'
                        }}>
                          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                              <Award size={20} style={{ color: memberIsFounder ? '#E2E8F0' : '#af1daa' }} />
                              <h3 style={{ 
                                color: memberIsFounder ? '#FFFFFF' : '#1E1B4B', 
                                fontSize: '1.15rem', 
                                fontFamily: "'Montserrat', sans-serif", 
                                margin: 0, 
                                fontWeight: '700' 
                              }}>
                                Miembro Fundadora
                              </h3>
                            </div>
                            {memberIsFounder && (
                              <span style={{ 
                                background: 'linear-gradient(135deg, #E2E8F0 0%, #94A3B8 100%)', 
                                color: '#0F172A', 
                                fontSize: '0.65rem', 
                                fontWeight: '800', 
                                letterSpacing: '0.5px', 
                                padding: '0.2rem 0.5rem', 
                                borderRadius: '4px' 
                              }}>
                                VIP
                              </span>
                            )}
                          </div>
                          
                          <p style={{ 
                            color: memberIsFounder ? '#CBD5E1' : '#64748B', 
                            fontSize: '0.8rem', 
                            lineHeight: '1.45', 
                            marginBottom: '1rem' 
                          }}>
                            Al activar esta opción, la socia tendrá el diseño platinado de alta distinción y se fijará automáticamente en la parte superior del directorio público.
                          </p>

                          <label style={{ 
                            display: 'flex', 
                            alignItems: 'center', 
                            gap: '0.75rem', 
                            cursor: 'pointer',
                            backgroundColor: memberIsFounder ? 'rgba(255,255,255,0.08)' : '#FAF5FF',
                            padding: '0.75rem 1rem',
                            borderRadius: '6px',
                            border: memberIsFounder ? '1px solid rgba(255,255,255,0.2)' : '1px solid #e6affc'
                          }}>
                            <input 
                              type="checkbox" 
                              checked={memberIsFounder} 
                              onChange={(e) => setMemberIsFounder(e.target.checked)}
                              style={{ 
                                accentColor: '#af1daa', 
                                width: '20px', 
                                height: '20px', 
                                cursor: 'pointer' 
                              }} 
                            />
                            <span style={{ 
                              color: memberIsFounder ? '#F8FAFC' : '#1E1B4B', 
                              fontWeight: '700', 
                              fontSize: '0.85rem' 
                            }}>
                              {memberIsFounder ? '✓ Es Socia Fundadora VIP (Fijada Arriba)' : 'Marcar como Socia Fundadora'}
                            </span>
                          </label>
                        </div>

                        {/* TARJETA LINKEDIN */}
                        <div style={{ backgroundColor: '#FFFFFF', borderRadius: '8px', padding: '1.5rem', border: '1px solid #E2E8F0' }}>
                          <h3 style={{ color: '#1E1B4B', fontSize: '1.3rem', fontFamily: "'Montserrat', sans-serif", marginBottom: '1rem' }}>
                            Linkedin
                          </h3>
                          <div style={{ position: 'relative' }}>
                            <input 
                              id="input-member-linkedin"
                              key={editingMember ? editingMember.linkedin : 'new-member-linkedin'}
                              type="text" 
                              placeholder="ingresa tu enlace"
                              defaultValue={editingMember ? editingMember.linkedin : ''}
                              style={{ width: '100%', padding: '0.75rem 0.75rem 0.75rem 2.25rem', border: '1px solid #FAF5FF', backgroundColor: '#FAF5FF', borderRadius: '4px', fontSize: '0.85rem', color: '#1E1B4B', outline: 'none' }}
                            />
                            <span style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: '#af1daa', display: 'flex', alignItems: 'center' }}>
                              <LinkIcon size={16} />
                            </span>
                          </div>
                        </div>

                      </div>

                    </div>
                  </div>
                )}

                {/* VISTA SOLICITUDES: BANDEJA DE ADMISIÓN, OPEN TO WORK Y PROPUESTAS EDITORIALES */}
                {adminSubTab === 'solicitudes' && (() => {
                  const pendingCount = solicitudesList.filter(s => s.estado === 'pendiente').length;
                  const afiliacionCount = solicitudesList.filter(s => s.tipo_solicitud === 'afiliacion').length;
                  const otwAndArtCount = solicitudesList.filter(s => s.tipo_solicitud === 'opentowork' || s.tipo_solicitud === 'articulo').length;

                  const filteredSolicitudes = solicitudesList.filter((item) => {
                    if (solicitudesFilter === 'pendientes') return item.estado === 'pendiente';
                    if (solicitudesFilter === 'afiliacion') return item.tipo_solicitud === 'afiliacion';
                    if (solicitudesFilter === 'opentowork') return item.tipo_solicitud === 'opentowork';
                    if (solicitudesFilter === 'articulo') return item.tipo_solicitud === 'articulo';
                    return true;
                  });

                  const tipoBadgeMap: Record<SolicitudItem['tipo_solicitud'], { label: string; bg: string; color: string }> = {
                    afiliacion: { label: 'AFILIACIÓN WIC', bg: 'rgba(175, 29, 170, 0.1)', color: '#af1daa' },
                    opentowork: { label: 'OPEN TO WORK', bg: 'rgba(15, 23, 42, 0.08)', color: '#0F172A' },
                    articulo: { label: 'PROPUESTA BLOG', bg: 'rgba(37, 99, 235, 0.1)', color: '#1D4ED8' },
                  };

                  const estadoBadgeMap: Record<SolicitudEstado, { label: string; bg: string; color: string; dot: string }> = {
                    pendiente: { label: 'PENDIENTE', bg: '#FEF3C7', color: '#92400E', dot: '#F59E0B' },
                    en_revision: { label: 'EN REVISIÓN', bg: '#DBEAFE', color: '#1E40AF', dot: '#3B82F6' },
                    aprobada: { label: 'ATENDIDA / APROBADA', bg: 'rgba(34, 197, 94, 0.12)', color: '#166534', dot: '#22C55E' },
                    rechazada: { label: 'DESCARTADA', bg: '#FEE2E2', color: '#991B1B', dot: '#EF4444' },
                  };

                  return (
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
                        <div>
                          <h1 style={{ color: '#1E1B4B', fontSize: '2.5rem', fontFamily: "'Montserrat', sans-serif", fontWeight: '800', marginBottom: '0.25rem' }}>
                            Solicitudes & Postulaciones
                          </h1>
                          <p style={{ color: '#64748B', fontSize: '0.95rem', margin: 0 }}>
                            Bandeja centralizada de postulaciones de membresía, Open to Work y propuestas de artículos.
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={refreshSolicitudes}
                          disabled={isLoadingSolicitudes}
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            padding: '0.7rem 1.25rem',
                            backgroundColor: '#FFFFFF',
                            color: '#1E1B4B',
                            border: '1px solid rgba(175, 29, 170, 0.25)',
                            borderRadius: '8px',
                            fontWeight: '700',
                            fontSize: '0.82rem',
                            cursor: isLoadingSolicitudes ? 'wait' : 'pointer',
                            boxShadow: '0 2px 8px rgba(175, 29, 170, 0.06)'
                          }}
                        >
                          <RefreshCw size={15} /> {isLoadingSolicitudes ? 'Actualizando...' : 'Actualizar bandeja'}
                        </button>
                      </div>

                      {solicitudesBackendPending && (
                        <div style={{
                          backgroundColor: '#FFFBEB',
                          border: '1px solid #FDE68A',
                          borderRadius: '10px',
                          padding: '1rem 1.25rem',
                          marginBottom: '1.5rem',
                          color: '#92400E',
                          fontSize: '0.86rem',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.75rem'
                        }}>
                          <AlertTriangle size={18} style={{ color: '#D97706', flexShrink: 0 }} />
                          <span>
                            <strong>Actualización pendiente en HostGator:</strong> Las solicitudes se siguen guardando en MySQL, pero para listarlas y cambiar su estado desde aquí debes subir el paquete actualizado del backend en cPanel.
                          </span>
                        </div>
                      )}

                      {/* MÉTRICAS DE SOLICITUDES */}
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: '1rem', marginBottom: '1.75rem', backgroundColor: '#FFFFFF', padding: '1.5rem 1.75rem', borderRadius: '12px', border: '1px solid rgba(175, 29, 170, 0.12)', boxShadow: '0 4px 16px rgba(175, 29, 170, 0.04)' }}>
                        <div style={{ paddingRight: '1rem', borderRight: '1px solid #E2E8F0' }}>
                          <span style={{ color: '#64748B', fontSize: '0.7rem', fontWeight: '800', letterSpacing: '0.5px' }}>TOTAL RECIBIDAS</span>
                          <h2 style={{ fontSize: '2.2rem', color: '#1E1B4B', marginTop: '0.25rem', marginBottom: 0, fontWeight: '800', fontFamily: "'Montserrat', sans-serif" }}>{solicitudesList.length}</h2>
                        </div>
                        <div style={{ paddingRight: '1rem', borderRight: '1px solid #E2E8F0', paddingLeft: '0.5rem' }}>
                          <span style={{ color: '#92400E', fontSize: '0.7rem', fontWeight: '800', letterSpacing: '0.5px' }}>PENDIENTES</span>
                          <h2 style={{ fontSize: '2.2rem', color: '#D97706', marginTop: '0.25rem', marginBottom: 0, fontWeight: '800', fontFamily: "'Montserrat', sans-serif" }}>{pendingCount}</h2>
                        </div>
                        <div style={{ paddingRight: '1rem', borderRight: '1px solid #E2E8F0', paddingLeft: '0.5rem' }}>
                          <span style={{ color: '#64748B', fontSize: '0.7rem', fontWeight: '800', letterSpacing: '0.5px' }}>POSTULACIONES WIC</span>
                          <h2 style={{ fontSize: '2.2rem', color: '#af1daa', marginTop: '0.25rem', marginBottom: 0, fontWeight: '800', fontFamily: "'Montserrat', sans-serif" }}>{afiliacionCount}</h2>
                        </div>
                        <div style={{ paddingLeft: '0.5rem' }}>
                          <span style={{ color: '#64748B', fontSize: '0.7rem', fontWeight: '800', letterSpacing: '0.5px' }}>OPEN TO WORK & BLOG</span>
                          <h2 style={{ fontSize: '2.2rem', color: '#1D4ED8', marginTop: '0.25rem', marginBottom: 0, fontWeight: '800', fontFamily: "'Montserrat', sans-serif" }}>{otwAndArtCount}</h2>
                        </div>
                      </div>

                      {/* FILTROS */}
                      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1.25rem' }}>
                        {([
                          { key: 'todas', label: `Todas (${solicitudesList.length})` },
                          { key: 'pendientes', label: `Pendientes (${pendingCount})` },
                          { key: 'afiliacion', label: 'Afiliación WIC' },
                          { key: 'opentowork', label: 'Open to Work' },
                          { key: 'articulo', label: 'Propuestas Blog' },
                        ] as const).map((tab) => {
                          const active = solicitudesFilter === tab.key;
                          return (
                            <button
                              key={tab.key}
                              type="button"
                              onClick={() => setSolicitudesFilter(tab.key)}
                              style={{
                                padding: '0.5rem 1rem',
                                borderRadius: '9999px',
                                border: active ? '1px solid #af1daa' : '1px solid #E2E8F0',
                                backgroundColor: active ? '#af1daa' : '#FFFFFF',
                                color: active ? '#FFFFFF' : '#475569',
                                fontWeight: '700',
                                fontSize: '0.78rem',
                                cursor: 'pointer',
                                transition: 'all 0.2s ease'
                              }}
                            >
                              {tab.label}
                            </button>
                          );
                        })}
                      </div>

                      {/* LISTADO */}
                      {filteredSolicitudes.length === 0 ? (
                        <div style={{ backgroundColor: '#FFFFFF', borderRadius: '12px', border: '1px solid rgba(175, 29, 170, 0.12)', padding: '3rem 2rem', textAlign: 'center', color: '#64748B' }}>
                          <Inbox size={38} style={{ color: '#CBD5E1', marginBottom: '0.75rem' }} />
                          <h3 style={{ color: '#1E1B4B', fontSize: '1.1rem', fontWeight: '700', marginBottom: '0.35rem' }}>
                            {isLoadingSolicitudes ? 'Cargando solicitudes...' : 'No hay solicitudes en esta vista'}
                          </h3>
                          <p style={{ fontSize: '0.88rem', margin: 0 }}>
                            Cuando alguien envíe un formulario en Únete a WIC, Open to Work o Contenidos aparecerá aquí automáticamente.
                          </p>
                        </div>
                      ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                          {filteredSolicitudes.map((sol) => {
                            const tBadge = tipoBadgeMap[sol.tipo_solicitud] || tipoBadgeMap.afiliacion;
                            const sBadge = estadoBadgeMap[sol.estado] || estadoBadgeMap.pendiente;
                            const cleanPhone = (sol.telefono || '').replace(/[^\d+]/g, '');
                            const cleanWa = cleanPhone.replace(/^\+/, '');
                            const isConfirmingDel = confirmDeleteSolicitudId === sol.id;
                            const isUpdating = updatingSolicitudId === sol.id;

                            return (
                              <div
                                key={sol.id}
                                style={{
                                  backgroundColor: isConfirmingDel ? '#FEF2F2' : '#FFFFFF',
                                  borderRadius: '12px',
                                  border: isConfirmingDel ? '1px solid #FECACA' : '1px solid rgba(175, 29, 170, 0.12)',
                                  padding: '1.35rem 1.5rem',
                                  boxShadow: '0 4px 14px rgba(15, 23, 42, 0.03)',
                                  display: 'flex',
                                  flexDirection: 'column',
                                  gap: '0.9rem'
                                }}
                              >
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.75rem' }}>
                                  <div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.35rem' }}>
                                      <span style={{ backgroundColor: tBadge.bg, color: tBadge.color, padding: '0.2rem 0.6rem', borderRadius: '6px', fontSize: '0.68rem', fontWeight: '800', letterSpacing: '0.5px' }}>
                                        {tBadge.label}
                                      </span>
                                      <span style={{ backgroundColor: sBadge.bg, color: sBadge.color, padding: '0.2rem 0.65rem', borderRadius: '9999px', fontSize: '0.68rem', fontWeight: '800', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                                        <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: sBadge.dot }} />
                                        {sBadge.label}
                                      </span>
                                      {sol.created_at && (
                                        <span style={{ color: '#94A3B8', fontSize: '0.76rem', fontWeight: '600', display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                                          <Clock size={13} /> {formatShortDateEs(sol.created_at)}
                                        </span>
                                      )}
                                    </div>
                                    <h3 style={{ fontSize: '1.1rem', fontWeight: '800', color: '#1E1B4B', margin: 0 }}>
                                      {sol.nombre_completo}
                                    </h3>
                                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.9rem', marginTop: '0.35rem', fontSize: '0.83rem', color: '#475569' }}>
                                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                                        <Mail size={14} style={{ color: '#af1daa' }} /> {sol.email}
                                      </span>
                                      {sol.telefono && (
                                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                                          <Phone size={14} style={{ color: '#af1daa' }} /> {sol.telefono}
                                        </span>
                                      )}
                                      {sol.empresa && (
                                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                                          <Building2 size={14} style={{ color: '#64748B' }} /> {sol.empresa}
                                        </span>
                                      )}
                                      {sol.cargo_actual && (
                                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                                          <Briefcase size={14} style={{ color: '#64748B' }} /> {sol.cargo_actual}
                                        </span>
                                      )}
                                    </div>
                                  </div>

                                  {/* CONTROLES DE ESTADO Y ACCIONES */}
                                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', flexWrap: 'wrap' }}>
                                    <select
                                      disabled={isUpdating}
                                      value={sol.estado}
                                      onChange={async (e) => {
                                        const nextEstado = e.target.value as SolicitudEstado;
                                        setUpdatingSolicitudId(sol.id);
                                        try {
                                          await updateSolicitudEstado(sol.id, nextEstado);
                                          setSolicitudesList(prev => prev.map(item => item.id === sol.id ? { ...item, estado: nextEstado } : item));
                                          showAdminToast('Estado actualizado', `Solicitud de ${sol.nombre_completo} marcada como ${estadoBadgeMap[nextEstado].label.toLowerCase()}.`, 'success');
                                        } catch (err) {
                                          showAdminToast('No se pudo actualizar', err instanceof Error ? err.message : 'Error de conexión', 'error');
                                        } finally {
                                          setUpdatingSolicitudId(null);
                                        }
                                      }}
                                      style={{
                                        padding: '0.45rem 0.75rem',
                                        borderRadius: '8px',
                                        border: '1px solid #CBD5E1',
                                        backgroundColor: '#FFFFFF',
                                        color: '#1E1B4B',
                                        fontWeight: '700',
                                        fontSize: '0.78rem',
                                        cursor: isUpdating ? 'wait' : 'pointer',
                                        outline: 'none'
                                      }}
                                    >
                                      <option value="pendiente">Estado: Pendiente</option>
                                      <option value="en_revision">Estado: En revisión</option>
                                      <option value="aprobada">Estado: Atendida / Aprobada</option>
                                      <option value="rechazada">Estado: Descartada</option>
                                    </select>

                                    <a
                                      href={`mailto:${encodeURIComponent(sol.email)}?subject=${encodeURIComponent('WIC Colombia — Respuesta a tu solicitud')}`}
                                      style={{
                                        padding: '0.45rem 0.8rem',
                                        borderRadius: '8px',
                                        backgroundColor: 'rgba(175, 29, 170, 0.08)',
                                        color: '#af1daa',
                                        fontWeight: '700',
                                        fontSize: '0.76rem',
                                        textDecoration: 'none',
                                        display: 'inline-flex',
                                        alignItems: 'center',
                                        gap: '0.35rem'
                                      }}
                                    >
                                      <Mail size={14} /> Correo
                                    </a>

                                    {cleanWa.length >= 7 && (
                                      <a
                                        href={`https://wa.me/${cleanWa}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        style={{
                                          padding: '0.45rem 0.8rem',
                                          borderRadius: '8px',
                                          backgroundColor: 'rgba(22, 163, 74, 0.1)',
                                          color: '#15803D',
                                          fontWeight: '700',
                                          fontSize: '0.76rem',
                                          textDecoration: 'none',
                                          display: 'inline-flex',
                                          alignItems: 'center',
                                          gap: '0.35rem'
                                        }}
                                      >
                                        <WhatsappIcon size={14} /> WhatsApp
                                      </a>
                                    )}

                                    {sol.linkedin_url && (
                                      <a
                                        href={sol.linkedin_url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        style={{
                                          padding: '0.45rem 0.8rem',
                                          borderRadius: '8px',
                                          backgroundColor: '#F1F5F9',
                                          color: '#0F172A',
                                          fontWeight: '700',
                                          fontSize: '0.76rem',
                                          textDecoration: 'none',
                                          display: 'inline-flex',
                                          alignItems: 'center',
                                          gap: '0.35rem'
                                        }}
                                      >
                                        <ExternalLink size={14} /> LinkedIn
                                      </a>
                                    )}

                                    {!isConfirmingDel && (
                                      <button
                                        type="button"
                                        title="Eliminar solicitud"
                                        onClick={() => setConfirmDeleteSolicitudId(sol.id)}
                                        style={{
                                          padding: '0.45rem 0.6rem',
                                          borderRadius: '8px',
                                          border: '1px solid #E2E8F0',
                                          backgroundColor: '#FFFFFF',
                                          color: '#94A3B8',
                                          cursor: 'pointer',
                                          display: 'inline-flex',
                                          alignItems: 'center'
                                        }}
                                      >
                                        <Trash2 size={14} />
                                      </button>
                                    )}
                                  </div>
                                </div>

                                {(sol.plan_interes || sol.experiencia_anos || sol.motivo_postulacion) && (
                                  <div style={{ backgroundColor: '#F8FAFC', borderRadius: '8px', padding: '0.8rem 1rem', fontSize: '0.84rem', color: '#334155', lineHeight: '1.55', border: '1px solid #F1F5F9' }}>
                                    {(sol.plan_interes || sol.experiencia_anos) && (
                                      <div style={{ display: 'flex', gap: '1.25rem', flexWrap: 'wrap', marginBottom: sol.motivo_postulacion ? '0.4rem' : 0, fontSize: '0.79rem', fontWeight: '700', color: '#475569' }}>
                                        {sol.plan_interes && <span>Plan: <strong style={{ color: '#af1daa' }}>{sol.plan_interes}</strong></span>}
                                        {sol.experiencia_anos && <span>Experiencia: <strong style={{ color: '#1E1B4B' }}>{sol.experiencia_anos}</strong></span>}
                                      </div>
                                    )}
                                    {sol.motivo_postulacion && (
                                      <p style={{ margin: 0, whiteSpace: 'pre-wrap' }}>{sol.motivo_postulacion}</p>
                                    )}
                                  </div>
                                )}

                                {isConfirmingDel && (
                                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '0.65rem', flexWrap: 'wrap', paddingTop: '0.35rem', borderTop: '1px solid #FECACA' }}>
                                    <span style={{ color: '#B91C1C', fontSize: '0.8rem', fontWeight: '700', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                                      <AlertTriangle size={15} /> ¿Eliminar definitivamente esta solicitud?
                                    </span>
                                    <button
                                      type="button"
                                      onClick={() => setConfirmDeleteSolicitudId(null)}
                                      style={{ padding: '0.4rem 0.85rem', borderRadius: '6px', border: '1px solid #CBD5E1', backgroundColor: '#FFFFFF', color: '#475569', fontSize: '0.76rem', fontWeight: '700', cursor: 'pointer' }}
                                    >
                                      Cancelar
                                    </button>
                                    <button
                                      type="button"
                                      disabled={isUpdating}
                                      onClick={async () => {
                                        setUpdatingSolicitudId(sol.id);
                                        try {
                                          await deleteSolicitud(sol.id);
                                          setSolicitudesList(prev => prev.filter(item => item.id !== sol.id));
                                          setConfirmDeleteSolicitudId(null);
                                          showAdminToast('Solicitud eliminada', `El registro de ${sol.nombre_completo} fue eliminado.`, 'success');
                                        } catch (err) {
                                          showAdminToast('No se pudo eliminar', err instanceof Error ? err.message : 'Error de conexión', 'error');
                                        } finally {
                                          setUpdatingSolicitudId(null);
                                        }
                                      }}
                                      style={{ padding: '0.4rem 0.9rem', borderRadius: '6px', border: 'none', backgroundColor: '#DC2626', color: '#FFFFFF', fontSize: '0.76rem', fontWeight: '700', cursor: 'pointer' }}
                                    >
                                      Sí, eliminar
                                    </button>
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })()}

                {/* VISTA 1: DASHBOARD GENERAL (SEGÚN MAQUETA SEGUNDA IMAGEN EXACTA) */}
                {adminSubTab === 'dashboard' && (
                  <div>
                    {/* TÍTULO & DESCRIPCIÓN */}
                    <div style={{ marginBottom: '2.5rem' }}>
                      <h1 style={{ color: '#1E1B4B', fontSize: '2.8rem', fontFamily: "'Montserrat', sans-serif", fontWeight: '700', marginBottom: '0.5rem' }}>
                        Dashboard
                      </h1>
                      <p style={{ color: '#64748B', fontSize: '1.05rem' }}>
                        Panel de control para la gestión del cumplimiento normativo y el seguimiento
                      </p>
                    </div>

                    {/* MÉTRICAS SUPERIORES (TOTAL DE MIEMBROS & TOTAL DE ARTÍCULOS) */}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', marginBottom: '2.5rem' }}>
                      
                      {/* MÉTRICA 1: TOTAL DE MIEMBROS */}
                      <div style={{ backgroundColor: '#FFFFFF', padding: '2rem', borderRadius: '12px', border: '1px solid rgba(175, 29, 170, 0.12)', boxShadow: '0 4px 16px rgba(175, 29, 170, 0.04)' }}>
                        <span style={{ color: '#64748B', fontSize: '0.75rem', fontWeight: '800', letterSpacing: '0.5px', textTransform: 'uppercase' }}>
                          TOTAL DE MIEMBROS ACTIVOS
                        </span>
                        <h2 style={{ fontSize: '2.8rem', fontFamily: "'Montserrat', sans-serif", color: '#af1daa', fontWeight: '800', margin: '0.5rem 0' }}>
                          {membersList.length}
                        </h2>
                        <div style={{ color: '#15803D', fontSize: '0.8rem', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                          <TrendingUp size={15} />
                          <span>
                            {membersList.length > 0
                              ? Math.round((membersList.filter(m => Boolean(m.name && m.role && m.photo && m.complianceExperience && m.linkedin)).length / membersList.length) * 100)
                              : 0}% de perfiles completos
                          </span>
                        </div>
                      </div>

                      {/* MÉTRICA 2: TOTAL DE ARTÍCULOS */}
                      <div style={{ backgroundColor: '#FFFFFF', padding: '2rem', borderRadius: '12px', border: '1px solid rgba(175, 29, 170, 0.12)', boxShadow: '0 4px 16px rgba(175, 29, 170, 0.04)' }}>
                        <span style={{ color: '#64748B', fontSize: '0.75rem', fontWeight: '800', letterSpacing: '0.5px', textTransform: 'uppercase' }}>
                          TOTAL DE PUBLICACIONES
                        </span>
                        <h2 style={{ fontSize: '2.8rem', fontFamily: "'Montserrat', sans-serif", color: '#af1daa', fontWeight: '800', margin: '0.5rem 0' }}>
                          {articlesList.length}
                        </h2>
                        <div style={{ color: '#af1daa', fontSize: '0.8rem', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                          <FileText size={15} />
                          <span>{articlesList.filter(a => a.status !== 'Borrador').length} publicados · {articlesList.filter(a => a.status === 'Borrador').length} en borrador</span>
                        </div>
                      </div>

                      {/* MÉTRICA 3: SOLICITUDES Y POSTULACIONES */}
                      <div
                        onClick={() => {
                          setAdminSubTab('solicitudes');
                          refreshSolicitudes();
                        }}
                        style={{ backgroundColor: '#FFFFFF', padding: '2rem', borderRadius: '12px', border: '1px solid rgba(175, 29, 170, 0.12)', boxShadow: '0 4px 16px rgba(175, 29, 170, 0.04)', cursor: 'pointer', transition: 'transform 0.2s ease' }}
                        onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
                        onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                      >
                        <span style={{ color: '#64748B', fontSize: '0.75rem', fontWeight: '800', letterSpacing: '0.5px', textTransform: 'uppercase' }}>
                          SOLICITUDES RECIBIDAS
                        </span>
                        <h2 style={{ fontSize: '2.8rem', fontFamily: "'Montserrat', sans-serif", color: '#af1daa', fontWeight: '800', margin: '0.5rem 0' }}>
                          {solicitudesList.length}
                        </h2>
                        <div style={{ color: solicitudesList.some(s => s.estado === 'pendiente') ? '#D97706' : '#15803D', fontSize: '0.8rem', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                          <Inbox size={15} />
                          <span>{solicitudesList.filter(s => s.estado === 'pendiente').length} pendientes de revisión →</span>
                        </div>
                      </div>

                    </div>

                    {/* TARJETAS DE ACCIONES RÁPIDAS (AGREGAR NUEVA SOCIA & CREAR NUEVO CONTENIDO) */}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', marginBottom: '2.5rem' }}>
                      
                      {/* TARJETA 1: AGREGAR NUEVA SOCIA */}
                      <div style={{ backgroundColor: '#FFFFFF', padding: '2.2rem 2rem', borderRadius: '12px', border: '1px solid rgba(175, 29, 170, 0.12)', boxShadow: '0 4px 16px rgba(175, 29, 170, 0.04)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', minHeight: '260px' }}>
                        <div>
                          <div style={{ width: '40px', height: '4px', backgroundColor: '#af1daa', borderRadius: '2px', marginBottom: '1.25rem' }} />
                          <h3 style={{ fontSize: '1.6rem', fontFamily: "'Montserrat', sans-serif", color: '#1E1B4B', fontWeight: '800', marginBottom: '0.75rem' }}>
                            Agregar nueva socia
                          </h3>
                          <p style={{ color: '#64748B', fontSize: '0.92rem', lineHeight: '1.6', margin: 0 }}>
                            Gestionar nuevas integrantes, subir fotografías institucionales y actualizar credenciales en el directorio oficial.
                          </p>
                        </div>

                        <div style={{ marginTop: '2rem' }}>
                          <button 
                            onClick={() => {
                              setEditingMember(null);
                              setMemberPhoto(null);
                              setMemberTags(['Compliance Bancario', 'Ley de Protección de Datos', 'Fintech']);
                              setMemberIsFounder(false);
                              setNewTagInput('');
                              setIsAddingTag(false);
                              setAdminSubTab('member-editor');
                            }}
                            style={{ 
                              backgroundColor: '#af1daa', 
                              color: '#FFFFFF', 
                              border: 'none', 
                              padding: '0.75rem 1.75rem', 
                              fontWeight: '700', 
                              fontSize: '0.85rem', 
                              cursor: 'pointer', 
                              borderRadius: '8px',
                              letterSpacing: '0.5px',
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '0.5rem',
                              boxShadow: '0 4px 12px rgba(175, 29, 170, 0.25)'
                            }}
                          >
                            AGREGAR <ArrowRight size={15} />
                          </button>
                        </div>
                      </div>

                      {/* TARJETA 2: CREAR NUEVO CONTENIDO */}
                      <div style={{ backgroundColor: '#FFFFFF', padding: '2.2rem 2rem', borderRadius: '12px', border: '1px solid rgba(175, 29, 170, 0.12)', boxShadow: '0 4px 16px rgba(175, 29, 170, 0.04)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', minHeight: '260px' }}>
                        <div>
                          <div style={{ width: '40px', height: '4px', backgroundColor: '#af1daa', borderRadius: '2px', marginBottom: '1.25rem' }} />
                          <h3 style={{ fontSize: '1.6rem', fontFamily: "'Montserrat', sans-serif", color: '#1E1B4B', fontWeight: '800', marginBottom: '0.75rem' }}>
                            Crear nuevo contenido
                          </h3>
                          <p style={{ color: '#64748B', fontSize: '0.92rem', lineHeight: '1.6', margin: 0 }}>
                            Publicar análisis jurídicos, novedades normativas sobre SAGRILAFT, PTEE y artículos de opinión en la web pública.
                          </p>
                        </div>

                        <div style={{ marginTop: '2rem' }}>
                          <button 
                            onClick={() => {
                              setIsPreviewUnsavedNew(false);
                              setEditingArticle(null);
                              setArticleCover(null);
                              setCoverFormat('horizontal');
                              setCoverPos({ x: 50, y: 50 });
                              setEditorStatus('Publicado');
                              setEditorCategory('Gestión de Riesgos');
                              setEditorBlocks(getArticleBlocks(null));
                              setAdminSubTab('blog-editor');
                            }}
                            style={{ 
                              backgroundColor: '#af1daa', 
                              color: '#FFFFFF', 
                              border: 'none', 
                              padding: '0.75rem 1.75rem', 
                              fontWeight: '700', 
                              fontSize: '0.85rem', 
                              cursor: 'pointer', 
                              borderRadius: '8px',
                              letterSpacing: '0.5px',
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '0.5rem',
                              boxShadow: '0 4px 12px rgba(175, 29, 170, 0.25)'
                            }}
                          >
                            CREAR <PenTool size={15} />
                          </button>
                        </div>
                      </div>

                    </div>

                  </div>
                )}

                {/* VISTA 2: LISTADO DEL BLOG ADMIN (SEGÚN MAQUETA IMAGEN EXACTA) */}
                {adminSubTab === 'blog-list' && (
                  <div>
                    {/* ENCABEZADO CON TÍTULO EN SERIF & BOTÓN NUEVO ARTÍCULO */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
                      <div>
                        <h1 style={{ color: '#1E1B4B', fontSize: '2.5rem', fontFamily: "'Montserrat', sans-serif", fontWeight: '800', marginBottom: '0.25rem' }}>
                          Blogs & Contenidos
                        </h1>
                        <p style={{ color: '#64748B', fontSize: '0.95rem' }}>
                          Gestión editorial y análisis de publicaciones especializadas de WIC Colombia.
                        </p>
                      </div>
                      <button 
                        className="btn btn-fuchsia"
                        onClick={() => {
                          setIsPreviewUnsavedNew(false);
                          setEditingArticle(null);
                          setArticleCover(null);
                          setCoverFormat('horizontal');
                          setCoverPos({ x: 50, y: 50 });
                          setEditorStatus('Publicado');
                          setEditorCategory('Gestión de Riesgos');
                          setEditorBlocks(getArticleBlocks(null));
                          setAdminSubTab('blog-editor');
                        }}
                        style={{ fontSize: '0.85rem', padding: '0.75rem 1.5rem', backgroundColor: '#af1daa', fontWeight: '700', letterSpacing: '0.5px', borderRadius: '8px' }}
                      >
                        + NUEVO ARTÍCULO
                      </button>
                    </div>

                    {/* TARJETAS DE MÉTRICAS SUPERIORES DE BLOG */}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '2rem', backgroundColor: '#FFFFFF', padding: '1.5rem 1.75rem', borderRadius: '12px', border: '1px solid rgba(175, 29, 170, 0.12)', boxShadow: '0 4px 16px rgba(175, 29, 170, 0.04)' }}>
                      <div style={{ paddingRight: '1rem', borderRight: '1px solid #E2E8F0' }}>
                        <span style={{ color: '#64748B', fontSize: '0.7rem', fontWeight: '800', letterSpacing: '0.5px' }}>ARTÍCULOS TOTALES</span>
                        <h2 style={{ fontSize: '2.2rem', color: '#af1daa', marginTop: '0.25rem', marginBottom: 0, fontWeight: '800', fontFamily: "'Montserrat', sans-serif" }}>{articlesList.length}</h2>
                      </div>
                      <div style={{ paddingRight: '1rem', borderRight: '1px solid #E2E8F0', paddingLeft: '0.5rem' }}>
                        <span style={{ color: '#64748B', fontSize: '0.7rem', fontWeight: '800', letterSpacing: '0.5px' }}>PUBLICADOS</span>
                        <h2 style={{ fontSize: '2.2rem', color: '#1E1B4B', marginTop: '0.25rem', marginBottom: 0, fontWeight: '800', fontFamily: "'Montserrat', sans-serif" }}>{articlesList.filter(a => a.status !== 'Borrador').length}</h2>
                      </div>
                      <div style={{ paddingRight: '1rem', borderRight: '1px solid #E2E8F0', paddingLeft: '0.5rem' }}>
                        <span style={{ color: '#64748B', fontSize: '0.7rem', fontWeight: '800', letterSpacing: '0.5px' }}>EN BORRADOR</span>
                        <h2 style={{ fontSize: '2.2rem', color: '#1E1B4B', marginTop: '0.25rem', marginBottom: 0, fontWeight: '800', fontFamily: "'Montserrat', sans-serif" }}>{articlesList.filter(a => a.status === 'Borrador').length}</h2>
                      </div>
                      <div style={{ paddingLeft: '0.5rem' }}>
                        <span style={{ color: '#af1daa', fontSize: '0.7rem', fontWeight: '800', letterSpacing: '0.5px' }}>CATEGORÍAS ACTIVAS</span>
                        <h2 style={{ fontSize: '2.2rem', color: '#af1daa', marginTop: '0.25rem', marginBottom: 0, fontWeight: '800', fontFamily: "'Montserrat', sans-serif" }}>
                          {new Set(articlesList.map(a => a.category).filter(Boolean)).size}
                        </h2>
                      </div>
                    </div>

                    {/* TABLA DE PUBLICACIONES CON MINIATURA DE IMAGEN */}
                    <div style={{ backgroundColor: '#FFFFFF', borderRadius: '12px', border: '1px solid rgba(175, 29, 170, 0.12)', overflow: 'hidden', boxShadow: '0 4px 16px rgba(175, 29, 170, 0.04)' }}>
                      <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.85rem' }}>
                        <thead>
                          <tr style={{ backgroundColor: '#FAF5FF', borderBottom: '1px solid rgba(175, 29, 170, 0.12)', color: '#64748B', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                            <th style={{ padding: '1rem 1.25rem' }}>CONTENIDO</th>
                            <th style={{ padding: '1rem 0.85rem' }}>ESTADO</th>
                            <th style={{ padding: '1rem 0.85rem' }}>AUTOR</th>
                            <th style={{ padding: '1rem 0.85rem' }}>FECHA</th>
                            <th style={{ padding: '1rem 1.25rem', textAlign: 'right' }}>ACCIONES</th>
                          </tr>
                        </thead>
                        <tbody>
                          {articlesList.map((art, index) => {
                            const isConfirmingArtDelete = confirmDeleteArticleId === art.id;
                            const isDeletingArt = deletingItemId === art.id;
                            return (
                            <tr
                              key={art.id || index}
                              style={{
                                backgroundColor: isConfirmingArtDelete ? '#FEF2F2' : 'transparent',
                                borderBottom: isConfirmingArtDelete ? '1px solid #FECACA' : '1px solid #F1F5F9',
                                transition: 'all 0.2s ease'
                              }}
                            >
                              
                              {/* COLUMNA CONTENIDO CON MINIATURA DE IMAGEN */}
                              <td style={{ padding: '1rem 1.25rem', display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
                                <div style={{ width: '64px', height: '48px', backgroundColor: '#E2E8F0', borderRadius: '4px', overflow: 'hidden', flexShrink: 0, border: isConfirmingArtDelete ? '2px solid #EF4444' : 'none' }}>
                                  <img 
                                    src={art.image || "/Fotos/Imagen para Inicio - Eventos 04.webp"} 
                                    alt={art.title} 
                                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                  />
                                </div>
                                <div>
                                  <div style={{ fontWeight: '700', color: isConfirmingArtDelete ? '#991B1B' : '#1E1B4B', fontSize: '0.95rem', marginBottom: '0.2rem' }}>{art.title}</div>
                                  <div style={{ color: isConfirmingArtDelete ? '#DC2626' : '#94A3B8', fontSize: '0.7rem', textTransform: 'uppercase', fontWeight: '700', letterSpacing: '0.5px' }}>{art.category}</div>
                                </div>
                              </td>

                              {isConfirmingArtDelete ? (
                                <td colSpan={4} style={{ padding: '0.85rem 1.25rem', textAlign: 'right' }}>
                                  <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'flex-end', gap: '0.75rem', flexWrap: 'wrap' }}>
                                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: '#B91C1C', fontWeight: '700', fontSize: '0.82rem' }}>
                                      <AlertTriangle size={16} style={{ color: '#DC2626', flexShrink: 0 }} />
                                      ¿Seguro que quieres eliminar esta publicación?
                                    </span>
                                    <button
                                      type="button"
                                      disabled={isDeletingArt}
                                      onClick={() => setConfirmDeleteArticleId(null)}
                                      style={{
                                        padding: '0.42rem 0.9rem',
                                        backgroundColor: '#FFFFFF',
                                        color: '#475569',
                                        border: '1px solid #CBD5E1',
                                        borderRadius: '6px',
                                        fontSize: '0.76rem',
                                        fontWeight: '700',
                                        cursor: 'pointer'
                                      }}
                                    >
                                      Cancelar
                                    </button>
                                    <button
                                      type="button"
                                      disabled={isDeletingArt}
                                      onClick={async () => {
                                        setDeletingItemId(art.id);
                                        try {
                                          await deleteArticulo((art as any).db_id || (art as any).slug || art.id);
                                          const fresh = await getArticulos(true);
                                          setArticlesList(fresh);
                                          setConfirmDeleteArticleId(null);
                                          showAdminToast('Publicación eliminada', `"${art.title}" fue eliminada del blog.`, 'success');
                                        } catch (err) {
                                          console.error("Error al eliminar artículo de MySQL:", err);
                                          showAdminToast('No se pudo eliminar la publicación', err instanceof Error ? err.message : 'Error de conexión con la base de datos.', 'error');
                                        } finally {
                                          setDeletingItemId(null);
                                        }
                                      }}
                                      style={{
                                        padding: '0.42rem 0.95rem',
                                        backgroundColor: '#DC2626',
                                        color: '#FFFFFF',
                                        border: 'none',
                                        borderRadius: '6px',
                                        fontSize: '0.76rem',
                                        fontWeight: '700',
                                        cursor: isDeletingArt ? 'wait' : 'pointer',
                                        display: 'inline-flex',
                                        alignItems: 'center',
                                        gap: '0.35rem',
                                        boxShadow: '0 4px 12px rgba(220, 38, 38, 0.3)'
                                      }}
                                    >
                                      <Trash2 size={14} /> {isDeletingArt ? 'Eliminando...' : 'Sí, eliminar'}
                                    </button>
                                  </div>
                                </td>
                              ) : (
                                <>
                                  {/* COLUMNA ESTADO */}
                                  <td style={{ padding: '1rem 0.85rem' }}>
                                    <span style={{ 
                                      color: art.status === 'Borrador' ? '#D97706' : '#166534', 
                                      fontSize: '0.75rem', 
                                      fontWeight: '700', 
                                      letterSpacing: '0.5px', 
                                      display: 'inline-flex', 
                                      alignItems: 'center', 
                                      gap: '0.35rem' 
                                    }}>
                                      <span style={{ width: '6px', height: '6px', backgroundColor: art.status === 'Borrador' ? '#F59E0B' : '#22C55E', borderRadius: '50%' }} />
                                      {art.status === 'Borrador' ? 'DRAFT' : 'PUBLISHED'}
                                    </span>
                                  </td>

                                  {/* COLUMNA AUTOR */}
                                  <td style={{ padding: '1rem 0.85rem', color: '#64748B', fontWeight: '600' }}>
                                    {art.author}
                                  </td>

                                  {/* COLUMNA FECHA */}
                                  <td style={{ padding: '1rem 0.85rem', color: '#64748B' }}>
                                    {art.date}
                                  </td>

                                  {/* COLUMNA ACCIONES CON ICONOS LINEALES */}
                                  <td style={{ padding: '1rem 1.25rem', textAlign: 'right' }}>
                                    <div style={{ display: 'inline-flex', gap: '0.75rem', color: '#64748B', cursor: 'pointer' }}>
                                      <span onClick={() => {
                                        setIsPreviewUnsavedNew(false);
                                        setEditingArticle(art);
                                        setArticleCover(art.image || null);
                                        setEditorBlocks(getArticleBlocks(art));
                                        setAdminSubTab('blog-editor');
                                      }} title="Editar"><Edit2 size={16} /></span>
                                      <span onClick={() => {
                                        setAdminPreviewOrigin('blog-list');
                                        setSelectedArticle(art);
                                        setActiveTab('contenido');
                                        window.scrollTo({ top: 0, behavior: 'smooth' });
                                      }} title="Ver en Web"><Eye size={16} /></span>
                                      <span onClick={() => setConfirmDeleteArticleId(art.id)} title="Eliminar" style={{ transition: 'color 0.15s ease' }} onMouseEnter={(e) => e.currentTarget.style.color = '#EF4444'} onMouseLeave={(e) => e.currentTarget.style.color = '#64748B'}><Trash2 size={16} /></span>
                                    </div>
                                  </td>
                                </>
                              )}

                            </tr>
                            );
                          })}
                        </tbody>
                      </table>

                      {/* PAGINACIÓN INFERIOR DE TABLA (100% REAL) */}
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem 1.25rem', borderTop: '1px solid #F1F5F9', color: '#94A3B8', fontSize: '0.75rem' }}>
                        <span>MOSTRANDO {articlesList.length} DE {articlesList.length} ARTÍCULOS</span>
                        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', color: '#af1daa', fontWeight: '700' }}>
                          <span style={{ color: '#af1daa', textDecoration: 'underline' }}>01</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* VISTA 3: EDITOR Y CREADOR DE ARTÍCULO FUNCIONAL */}
                {adminSubTab === 'blog-editor' && (
                  <div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: '2.5rem', alignItems: 'start' }}>
                      
                      {/* COLUMNA IZQUIERDA: CONTENIDO PRINCIPAL DE LA ENTRADA */}
                      <div>
                        <button 
                          onClick={() => setAdminSubTab('blog-list')} 
                          style={{ background: 'none', border: 'none', color: '#64748B', fontSize: '0.9rem', cursor: 'pointer', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: '600' }}
                        >
                          ← Volver al listado de entradas
                        </button>
                        
                        <h1 style={{ color: '#1E1B4B', fontSize: '2.8rem', fontFamily: "'Montserrat', sans-serif", fontWeight: '700', marginBottom: '0.25rem' }}>
                          {editingArticle ? 'Editar Entrada' : 'Nueva Entrada'}
                        </h1>
                        <span style={{ color: '#64748B', fontSize: '0.75rem', fontWeight: '700', letterSpacing: '0.5px', textTransform: 'uppercase', display: 'block', marginBottom: '0.75rem' }}>
                          ENCABEZADO PRINCIPAL
                        </span>

                        {/* TÍTULO DEL ARTÍCULO */}
                        <div style={{ marginBottom: '1.5rem', borderBottom: '1px solid #E2E8F0', paddingBottom: '0.5rem' }}>
                          <input 
                            id="input-article-title"
                            key={editingArticle ? (editingArticle.id || editingArticle.title) : 'new-article-title'}
                            type="text" 
                            placeholder="Escribe aquí el Título del Artículo..."
                            defaultValue={editingArticle ? editingArticle.title : ''}
                            style={{ 
                              width: '100%', 
                              fontSize: '2.2rem', 
                              fontFamily: "'Montserrat', sans-serif", 
                              color: '#1E1B4B', 
                              border: 'none', 
                              outline: 'none', 
                              backgroundColor: 'transparent' 
                            }}
                          />
                        </div>

                        {/* SELECTOR DE 3 TIPOS DE PORTADA (HORIZONTAL / VERTICAL / CUADRADA) + ENCUADRE POR ARRASTRE */}
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '0.65rem' }}>
                          <span style={{ fontSize: '0.73rem', fontWeight: '800', color: '#475569', letterSpacing: '0.5px', textTransform: 'uppercase' }}>
                            Formato de Portada
                          </span>
                          <div style={{ display: 'inline-flex', backgroundColor: '#F1F5F9', padding: '0.25rem', borderRadius: '10px', gap: '0.25rem', border: '1px solid #E2E8F0' }}>
                            {([
                              { id: 'horizontal' as CoverFormat, label: '▭ Horizontal' },
                              { id: 'vertical' as CoverFormat, label: '▯ Vertical' },
                              { id: 'cuadrada' as CoverFormat, label: '□ Cuadrada' },
                            ]).map((fmtOpt) => {
                              const active = coverFormat === fmtOpt.id;
                              return (
                                <button
                                  key={fmtOpt.id}
                                  type="button"
                                  onClick={() => setCoverFormat(fmtOpt.id)}
                                  style={{
                                    padding: '0.38rem 0.85rem',
                                    borderRadius: '7px',
                                    border: 'none',
                                    fontSize: '0.76rem',
                                    fontWeight: '700',
                                    cursor: 'pointer',
                                    backgroundColor: active ? '#af1daa' : 'transparent',
                                    color: active ? '#FFFFFF' : '#475569',
                                    boxShadow: active ? '0 2px 8px rgba(175, 29, 170, 0.3)' : 'none',
                                    transition: 'all 0.18s ease'
                                  }}
                                >
                                  {fmtOpt.label}
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        {/* SUBIDA DE IMAGEN DESTACADA INTERACTIVA CON MOVER / ENCUADRAR */}
                        <div 
                          style={{ 
                            borderRadius: '10px', 
                            overflow: 'hidden', 
                            marginBottom: '1.5rem', 
                            boxShadow: '0 4px 14px rgba(0,0,0,0.06)',
                            backgroundColor: '#FAF5FF',
                            minHeight: '200px',
                            width: '100%',
                            maxWidth: coverFormat === 'vertical' ? '380px' : coverFormat === 'cuadrada' ? '400px' : '100%',
                            aspectRatio: (articleCover || editingArticle?.image)
                              ? (coverFormat === 'vertical' ? '4 / 5' : coverFormat === 'cuadrada' ? '1 / 1' : '16 / 9')
                              : undefined,
                            marginLeft: coverFormat === 'horizontal' ? '0' : 'auto',
                            marginRight: coverFormat === 'horizontal' ? '0' : 'auto',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            border: isDraggingCover ? '2px solid #af1daa' : '2px dashed #af1daa',
                            position: 'relative',
                            cursor: (articleCover || editingArticle?.image) ? (isDraggingCover ? 'grabbing' : 'grab') : 'pointer',
                            userSelect: 'none',
                            touchAction: 'none',
                            transition: 'max-width 0.25s ease'
                          }}
                          onPointerDown={(e) => {
                            if (!(articleCover || editingArticle?.image)) return;
                            if ((e.target as HTMLElement).closest('label, button, input')) return;
                            e.currentTarget.setPointerCapture(e.pointerId);
                            setIsDraggingCover(true);
                            setCoverDragOrigin({
                              clientX: e.clientX,
                              clientY: e.clientY,
                              startX: coverPos.x,
                              startY: coverPos.y,
                            });
                          }}
                          onPointerMove={(e) => {
                            if (!isDraggingCover || !coverDragOrigin) return;
                            const rect = e.currentTarget.getBoundingClientRect();
                            const dx = ((e.clientX - coverDragOrigin.clientX) / Math.max(rect.width, 1)) * 100;
                            const dy = ((e.clientY - coverDragOrigin.clientY) / Math.max(rect.height, 1)) * 100;
                            setCoverPos({
                              x: Math.max(0, Math.min(100, Math.round(coverDragOrigin.startX - dx))),
                              y: Math.max(0, Math.min(100, Math.round(coverDragOrigin.startY - dy))),
                            });
                          }}
                          onPointerUp={() => {
                            setIsDraggingCover(false);
                            setCoverDragOrigin(null);
                          }}
                          onPointerCancel={() => {
                            setIsDraggingCover(false);
                            setCoverDragOrigin(null);
                          }}
                          onClick={() => {
                            if (!articleCover && !editingArticle?.image) {
                              document.getElementById('input-article-file')?.click();
                            }
                          }}
                        >
                          <input 
                            id="input-article-file"
                            type="file" 
                            accept="image/*" 
                            style={{ display: 'none' }} 
                            onChange={async (e) => {
                              const file = e.target.files?.[0];
                              if (file) {
                                try {
                                  const opt = await optimizeImageForWeb(file, { maxWidth: 1300, maxHeight: 1300, quality: 0.82 });
                                  setArticleCover(opt.base64);
                                  setCoverPos({ x: 50, y: 50 });
                                  const serverUrl = await uploadImageToServer(opt.base64, 'articulos');
                                  setArticleCover(serverUrl);
                                } catch (err) {
                                  console.error('Error al optimizar/subir portada:', err);
                                  showAdminToast('Error al subir la portada', 'Verifica tu conexión e inténtalo de nuevo.', 'error');
                                }
                              }
                            }}
                          />
                          {(articleCover || editingArticle?.image) ? (
                            <div style={{ width: '100%', height: '100%', position: 'relative' }}>
                              <img 
                                src={articleCover || editingArticle?.image} 
                                alt="Portada Entrada"
                                draggable={false}
                                style={{
                                  width: '100%',
                                  height: '100%',
                                  objectFit: 'cover',
                                  objectPosition: `${coverPos.x}% ${coverPos.y}%`,
                                  display: 'block',
                                  pointerEvents: 'none'
                                }} 
                              />
                              {/* INDICADOR DE ARRASTRE Y BOTÓN CENTRAR */}
                              <div style={{
                                position: 'absolute',
                                bottom: '12px',
                                left: '12px',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.5rem',
                                backgroundColor: 'rgba(10, 17, 40, 0.72)',
                                backdropFilter: 'blur(6px)',
                                color: '#FFFFFF',
                                padding: '5px 11px',
                                borderRadius: '9999px',
                                fontSize: '0.73rem',
                                fontWeight: '700'
                              }}>
                                <span style={{ pointerEvents: 'none' }}>✥ Arrastra la foto para ajustar</span>
                                {(coverPos.x !== 50 || coverPos.y !== 50) && (
                                  <button
                                    type="button"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setCoverPos({ x: 50, y: 50 });
                                    }}
                                    style={{
                                      backgroundColor: '#af1daa',
                                      color: '#FFFFFF',
                                      border: 'none',
                                      borderRadius: '9999px',
                                      padding: '2px 8px',
                                      fontSize: '0.68rem',
                                      fontWeight: '800',
                                      cursor: 'pointer'
                                    }}
                                  >
                                    Centrar
                                  </button>
                                )}
                              </div>

                              <div style={{ 
                                position: 'absolute', 
                                top: '12px', 
                                right: '12px', 
                                display: 'flex', 
                                gap: '8px', 
                                backgroundColor: 'rgba(0,0,0,0.55)', 
                                backdropFilter: 'blur(4px)', 
                                padding: '6px 10px', 
                                borderRadius: '20px' 
                              }}>
                                <label 
                                  title="Cambiar Imagen" 
                                  onClick={(e) => e.stopPropagation()} 
                                  style={{ color: '#FFFFFF', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
                                >
                                  <Camera size={18} />
                                  <input 
                                    type="file" 
                                    accept="image/*" 
                                    style={{ display: 'none' }} 
                                    onChange={async (e) => {
                                      const file = e.target.files?.[0];
                                      if (file) {
                                        try {
                                          const opt = await optimizeImageForWeb(file, { maxWidth: 1300, maxHeight: 1300, quality: 0.82 });
                                          setArticleCover(opt.base64);
                                          setCoverPos({ x: 50, y: 50 });
                                          const serverUrl = await uploadImageToServer(opt.base64, 'articulos');
                                          setArticleCover(serverUrl);
                                        } catch (err) {
                                          console.error('Error al cambiar portada:', err);
                                          showAdminToast('Error al subir la imagen', 'Inténtalo nuevamente.', 'error');
                                        }
                                      }
                                    }} 
                                  />
                                </label>
                                <button 
                                  type="button" 
                                  title="Quitar Imagen" 
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setArticleCover(null);
                                    if (editingArticle) {
                                      setEditingArticle({ ...editingArticle, image: '' });
                                    }
                                  }} 
                                  style={{ background: 'none', border: 'none', color: '#FF6B6B', cursor: 'pointer', display: 'flex', alignItems: 'center', padding: 0 }}
                                >
                                  <Trash2 size={18} />
                                </button>
                              </div>
                            </div>
                          ) : (
                            <div style={{ textAlign: 'center', color: '#af1daa', padding: '2.5rem' }}>
                              <Camera size={40} style={{ margin: '0 auto 0.6rem' }} />
                              <p style={{ fontWeight: '700', margin: '0 0 0.35rem', fontSize: '1rem' }}>Subir Imagen de Portada</p>
                              <span style={{ color: '#94A3B8', fontSize: '0.85rem' }}>Haz clic aquí para elegir tu portada ({coverFormat})</span>
                            </div>
                          )}
                        </div>

                        {/* BARRA DE HERRAMIENTAS EDITOR EN TEXTO (WYSIWYG INTERACTIVO FOTO 1) */}
                        <div style={{ 
                          display: 'flex', 
                          alignItems: 'center', 
                          justifyContent: 'space-between', 
                          backgroundColor: '#FFFFFF', 
                          border: '1px solid #E2E8F0', 
                          borderRadius: '6px', 
                          padding: '0.6rem 1rem', 
                          marginBottom: '1.5rem',
                          flexWrap: 'wrap',
                          gap: '0.75rem'
                        }}>
                          <div style={{ display: 'flex', gap: '1.25rem', color: '#1E1B4B', fontWeight: '700', fontSize: '0.95rem', alignItems: 'center' }}>
                            <span 
                              style={{ cursor: 'pointer', padding: '0.2rem 0.4rem', borderRadius: '4px' }} 
                              title="Agregar Párrafo de texto" 
                              onClick={() => {
                                const newId = `blk-${Date.now()}`;
                                setEditorBlocks(prev => [...prev, { id: newId, type: 'paragraph', text: '' }]);
                              }}
                            >
                              B
                            </span>
                            <span 
                              style={{ cursor: 'pointer', fontStyle: 'italic', padding: '0.2rem 0.4rem', borderRadius: '4px' }} 
                              title="Cursiva / Cita" 
                              onClick={() => {
                                const newId = `blk-${Date.now()}`;
                                setEditorBlocks(prev => [...prev, { id: newId, type: 'quote', text: '' }]);
                              }}
                            >
                              I
                            </span>
                            <span 
                              style={{ cursor: 'pointer', padding: '0.2rem 0.4rem', borderRadius: '4px' }} 
                              title="Agregar Subtítulo o Lista" 
                              onClick={() => {
                                const newId = `blk-${Date.now()}`;
                                setEditorBlocks(prev => [...prev, { id: newId, type: 'heading', text: 'Nuevo Subtítulo' }]);
                              }}
                            >
                              =
                            </span>
                            
                            {/* BOTÓN "" DE CITA DE AUTOR (AGREGA O DESPLAZA A CITA) */}
                            <span 
                              style={{ 
                                cursor: 'pointer', 
                                fontSize: '1.1rem', 
                                padding: '0.2rem 0.5rem',
                                borderRadius: '4px',
                                color: '#af1daa'
                              }} 
                              title="+ Agregar Cita Estratégica del Autor" 
                              onClick={() => {
                                const newId = `blk-${Date.now()}`;
                                setEditorBlocks(prev => [...prev, { id: newId, type: 'quote', text: 'inserta aquí una cita estratégica que resalte la visión del autor' }]);
                              }}
                            >
                              “”
                            </span>

                            {/* BOTÓN ⊞ DE TARJETAS PARALELAS */}
                            <span 
                              style={{ 
                                cursor: 'pointer', 
                                fontSize: '1.1rem',
                                padding: '0.2rem 0.5rem',
                                borderRadius: '4px',
                                color: '#af1daa'
                              }} 
                              title="+ Agregar Tarjetas Dinámicas en Paralelo (2 columnas)" 
                              onClick={() => {
                                const newId = `blk-${Date.now()}`;
                                setEditorBlocks(prev => [...prev, { 
                                  id: newId, 
                                  type: 'cards', 
                                  card1Title: 'Nuevo Pilar Estratégico 1', 
                                  card1Text: 'Descripción del punto de vista o directriz...',
                                  card2Title: 'Nuevo Pilar Estratégico 2', 
                                  card2Text: 'Descripción del punto de vista o directriz...'
                                }]);
                              }}
                            >
                              ⊞
                            </span>
                          </div>

                          <div style={{ display: 'flex', gap: '1.25rem', color: '#64748B', fontSize: '0.85rem' }}>
                            <span 
                              style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.3rem' }} 
                              onClick={() => {
                                const newId = `blk-${Date.now()}`;
                                setEditorBlocks(prev => [...prev, { id: newId, type: 'image', imageUrl: '/Fotos/Imagen para Inicio - 02.webp', imageCaption: 'Pie de foto descriptivo' }]);
                              }}
                            >
                              📷 Imagen
                            </span>
                            <span 
                              style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.3rem' }} 
                              onClick={() => {
                                const newId = `blk-${Date.now()}`;
                                setEditorBlocks(prev => [...prev, { id: newId, type: 'list', items: ['Punto o lineamiento clave 1', 'Punto o lineamiento clave 2'] }]);
                              }}
                            >
                              <List size={15} /> + Lista
                            </span>
                            <span 
                              style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.3rem' }} 
                              onClick={() => {
                                const link = prompt('Ingresa la URL del enlace:');
                                if (link) {
                                  const newId = `blk-${Date.now()}`;
                                  setEditorBlocks(prev => [...prev, { id: newId, type: 'paragraph', text: `Enlace de referencia: [${link}](${link})` }]);
                                }
                              }}
                            >
                              🔗 Enlace
                            </span>
                          </div>
                        </div>

                        {/* LIENZO DE BLOQUES DINÁMICOS MODULARES (REORDENAR, AGREGAR Y ELIMINAR LIBREMENTE) */}
                        <div style={{ marginBottom: '2rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                          {editorBlocks.map((block, index) => {
                            const isFirst = index === 0;
                            const isLast = index === editorBlocks.length - 1;

                            return (
                              <div 
                                key={block.id || `blk-${index}`}
                                style={{ 
                                  backgroundColor: '#FFFFFF', 
                                  border: '1px solid #E2E8F0', 
                                  borderRadius: '8px', 
                                  padding: '1.25rem 1.5rem',
                                  boxShadow: '0 2px 8px rgba(0,0,0,0.02)',
                                  transition: 'border-color 0.2s ease',
                                  position: 'relative'
                                }}
                              >
                                {/* BARRA SUPERIOR DE CONTROL DEL BLOQUE: TÍTULO, SUBIR, BAJAR, ELIMINAR */}
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', borderBottom: '1px solid #F1F5F9', paddingBottom: '0.65rem' }}>
                                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <span style={{ 
                                      backgroundColor: block.type === 'quote' ? '#FDF4FF' : block.type === 'cards' ? '#FAF5FF' : block.type === 'heading' ? '#F0FDF4' : block.type === 'list' ? '#FFFBEB' : '#F8FAFC', 
                                      color: block.type === 'quote' || block.type === 'cards' ? '#af1daa' : '#1E1B4B', 
                                      fontSize: '0.72rem', 
                                      fontWeight: '800', 
                                      letterSpacing: '0.5px', 
                                      textTransform: 'uppercase',
                                      padding: '0.3rem 0.65rem',
                                      borderRadius: '4px',
                                      display: 'inline-flex',
                                      alignItems: 'center',
                                      gap: '0.35rem'
                                    }}>
                                      {block.type === 'paragraph' && <><Type size={13} /> Bloque {index + 1}: Párrafo</>}
                                      {block.type === 'quote' && <><Quote size={13} /> Bloque {index + 1}: Cita Estratégica</>}
                                      {block.type === 'cards' && <><Columns2 size={13} /> Bloque {index + 1}: Tarjetas 2 Columnas</>}
                                      {block.type === 'heading' && <><Heading2 size={13} /> Bloque {index + 1}: Subtítulo</>}
                                      {block.type === 'list' && <><List size={13} /> Bloque {index + 1}: Lista</>}
                                      {block.type === 'image' && <><Camera size={13} /> Bloque {index + 1}: Imagen</>}
                                    </span>
                                  </div>

                                  {/* BOTONES DE REORDENAMIENTO Y GESTIÓN */}
                                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                                    <button 
                                      type="button"
                                      disabled={isFirst}
                                      onClick={() => {
                                        setEditorBlocks(prev => {
                                          if (index <= 0) return prev;
                                          const copy = [...prev];
                                          const temp = copy[index];
                                          copy[index] = copy[index - 1];
                                          copy[index - 1] = temp;
                                          return copy;
                                        });
                                      }}
                                      title="Mover hacia arriba"
                                      style={{ 
                                        backgroundColor: isFirst ? '#F1F5F9' : '#FAF5FF', 
                                        color: isFirst ? '#94A3B8' : '#af1daa', 
                                        border: '1px solid',
                                        borderColor: isFirst ? '#E2E8F0' : '#E9D5FF',
                                        padding: '0.35rem 0.6rem', 
                                        borderRadius: '4px', 
                                        cursor: isFirst ? 'not-allowed' : 'pointer',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '0.25rem',
                                        fontSize: '0.75rem',
                                        fontWeight: '700'
                                      }}
                                    >
                                      <ArrowUp size={14} /> Subir
                                    </button>

                                    <button 
                                      type="button"
                                      disabled={isLast}
                                      onClick={() => {
                                        setEditorBlocks(prev => {
                                          if (index >= prev.length - 1) return prev;
                                          const copy = [...prev];
                                          const temp = copy[index];
                                          copy[index] = copy[index + 1];
                                          copy[index + 1] = temp;
                                          return copy;
                                        });
                                      }}
                                      title="Mover hacia abajo"
                                      style={{ 
                                        backgroundColor: isLast ? '#F1F5F9' : '#FAF5FF', 
                                        color: isLast ? '#94A3B8' : '#af1daa', 
                                        border: '1px solid',
                                        borderColor: isLast ? '#E2E8F0' : '#E9D5FF',
                                        padding: '0.35rem 0.6rem', 
                                        borderRadius: '4px', 
                                        cursor: isLast ? 'not-allowed' : 'pointer',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '0.25rem',
                                        fontSize: '0.75rem',
                                        fontWeight: '700'
                                      }}
                                    >
                                      <ArrowDown size={14} /> Bajar
                                    </button>

                                    <button 
                                      type="button"
                                      onClick={() => {
                                        if (editorBlocks.length <= 1) {
                                          showAdminToast('Bloque requerido', 'El artículo debe tener al menos un bloque de contenido.', 'error');
                                          return;
                                        }
                                        setEditorBlocks(prev => prev.filter((_, i) => i !== index));
                                      }}
                                      title="Eliminar este bloque"
                                      style={{ 
                                        backgroundColor: '#FFF1F2', 
                                        color: '#E11D48', 
                                        border: '1px solid #FECDD3', 
                                        padding: '0.35rem 0.6rem', 
                                        borderRadius: '4px', 
                                        cursor: 'pointer',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '0.25rem',
                                        fontSize: '0.75rem',
                                        fontWeight: '700'
                                      }}
                                    >
                                      <Trash2 size={14} /> Eliminar
                                    </button>
                                  </div>
                                </div>

                                {/* CUERPO ESPECÍFICO SEGÚN EL TIPO DE BLOQUE */}
                                <div>
                                  {/* 1. BLOQUE DE PÁRRAFO */}
                                  {block.type === 'paragraph' && (
                                    <div>
                                      <textarea 
                                        rows={4}
                                        value={block.text || ''}
                                        onChange={(e) => {
                                          const val = e.target.value;
                                          setEditorBlocks(prev => {
                                            const copy = [...prev];
                                            copy[index] = { ...copy[index], text: val };
                                            return copy;
                                          });
                                        }}
                                        placeholder="Escribe el texto de este párrafo aquí..."
                                        style={{ 
                                          width: '100%', 
                                          padding: '0.85rem 1rem', 
                                          border: '1px solid #E2E8F0', 
                                          borderRadius: '6px',
                                          backgroundColor: '#FFFFFF', 
                                          fontSize: '0.98rem', 
                                          lineHeight: '1.7', 
                                          fontFamily: "'Montserrat', sans-serif",
                                          color: '#1E1B4B',
                                          outline: 'none',
                                          boxSizing: 'border-box'
                                        }}
                                      />
                                    </div>
                                  )}

                                  {/* 2. BLOQUE DE CITA ESTRATÉGICA (DISEÑO IDÉNTICO FOTO 1) */}
                                  {block.type === 'quote' && (
                                    <div style={{ 
                                      backgroundColor: '#FDF4FF', 
                                      borderLeft: '4px solid #af1daa', 
                                      borderRadius: '0 8px 8px 0', 
                                      padding: '1.25rem 1.75rem', 
                                      position: 'relative'
                                    }}>
                                      <input 
                                        type="text"
                                        value={block.text || ''}
                                        onChange={(e) => {
                                          const val = e.target.value;
                                          setEditorBlocks(prev => {
                                            const copy = [...prev];
                                            copy[index] = { ...copy[index], text: val };
                                            return copy;
                                          });
                                        }}
                                        placeholder="inserta aquí una cita estratégica que resalte la visión del autor"
                                        style={{ 
                                          width: '90%',
                                          backgroundColor: 'transparent',
                                          border: 'none',
                                          outline: 'none',
                                          color: '#af1daa', 
                                          fontSize: '1.15rem', 
                                          fontFamily: "'Montserrat', sans-serif", 
                                          fontStyle: 'italic',
                                          fontWeight: '600'
                                        }}
                                      />
                                      <span style={{ 
                                        position: 'absolute', 
                                        right: '1.5rem', 
                                        bottom: '0.5rem', 
                                        fontSize: '3.5rem', 
                                        color: 'rgba(143, 0, 141, 0.25)', 
                                        fontFamily: "'Montserrat', sans-serif",
                                        lineHeight: 1,
                                        pointerEvents: 'none'
                                      }}>
                                        ””
                                      </span>
                                    </div>
                                  )}

                                  {/* 3. BLOQUE DE TARJETAS PARALELAS (2 COLUMNAS) */}
                                  {block.type === 'cards' && (
                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem' }}>
                                      {/* TARJETA 1 */}
                                      <div style={{ backgroundColor: '#FAF5FF', borderLeft: '3px solid #af1daa', padding: '1rem 1.25rem', borderRadius: '4px', borderTop: '1px solid #E2E8F0', borderRight: '1px solid #E2E8F0', borderBottom: '1px solid #E2E8F0' }}>
                                        <input 
                                          type="text" 
                                          value={block.card1Title || ''}
                                          onChange={(e) => {
                                            const val = e.target.value;
                                            setEditorBlocks(prev => {
                                              const copy = [...prev];
                                              copy[index] = { ...copy[index], card1Title: val };
                                              return copy;
                                            });
                                          }}
                                          placeholder="Título Tarjeta 1"
                                          style={{ width: '100%', color: '#1E1B4B', fontSize: '0.95rem', marginBottom: '0.4rem', fontWeight: '700', border: 'none', outline: 'none', backgroundColor: 'transparent' }}
                                        />
                                        <textarea 
                                          rows={3}
                                          value={block.card1Text || ''}
                                          onChange={(e) => {
                                            const val = e.target.value;
                                            setEditorBlocks(prev => {
                                              const copy = [...prev];
                                              copy[index] = { ...copy[index], card1Text: val };
                                              return copy;
                                            });
                                          }}
                                          placeholder="Texto explicativo..."
                                          style={{ width: '100%', color: '#64748B', fontSize: '0.85rem', lineHeight: '1.5', border: 'none', outline: 'none', backgroundColor: 'transparent', resize: 'none', fontFamily: 'inherit' }}
                                        />
                                      </div>

                                      {/* TARJETA 2 */}
                                      <div style={{ backgroundColor: '#FAF5FF', borderLeft: '3px solid #af1daa', padding: '1rem 1.25rem', borderRadius: '4px', borderTop: '1px solid #E2E8F0', borderRight: '1px solid #E2E8F0', borderBottom: '1px solid #E2E8F0' }}>
                                        <input 
                                          type="text" 
                                          value={block.card2Title || ''}
                                          onChange={(e) => {
                                            const val = e.target.value;
                                            setEditorBlocks(prev => {
                                              const copy = [...prev];
                                              copy[index] = { ...copy[index], card2Title: val };
                                              return copy;
                                            });
                                          }}
                                          placeholder="Título Tarjeta 2"
                                          style={{ width: '100%', color: '#1E1B4B', fontSize: '0.95rem', marginBottom: '0.4rem', fontWeight: '700', border: 'none', outline: 'none', backgroundColor: 'transparent' }}
                                        />
                                        <textarea 
                                          rows={3}
                                          value={block.card2Text || ''}
                                          onChange={(e) => {
                                            const val = e.target.value;
                                            setEditorBlocks(prev => {
                                              const copy = [...prev];
                                              copy[index] = { ...copy[index], card2Text: val };
                                              return copy;
                                            });
                                          }}
                                          placeholder="Texto explicativo..."
                                          style={{ width: '100%', color: '#64748B', fontSize: '0.85rem', lineHeight: '1.5', border: 'none', outline: 'none', backgroundColor: 'transparent', resize: 'none', fontFamily: 'inherit' }}
                                        />
                                      </div>
                                    </div>
                                  )}

                                  {/* 4. BLOQUE DE SUBTÍTULO / HEADING */}
                                  {block.type === 'heading' && (
                                    <div>
                                      <input 
                                        type="text"
                                        value={block.text || ''}
                                        onChange={(e) => {
                                          const val = e.target.value;
                                          setEditorBlocks(prev => {
                                            const copy = [...prev];
                                            copy[index] = { ...copy[index], text: val };
                                            return copy;
                                          });
                                        }}
                                        placeholder="Escribe el subtítulo de la sección..."
                                        style={{ 
                                          width: '100%', 
                                          padding: '0.5rem 0', 
                                          border: 'none', 
                                          borderBottom: '2px solid #E2E8F0', 
                                          fontSize: '1.3rem', 
                                          fontWeight: '800', 
                                          color: '#1E1B4B', 
                                          fontFamily: "'Montserrat', sans-serif",
                                          outline: 'none',
                                          backgroundColor: 'transparent'
                                        }}
                                      />
                                    </div>
                                  )}

                                  {/* 5. BLOQUE DE LISTA / VIÑETAS */}
                                  {block.type === 'list' && (
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                      {(block.items || []).map((item, itemIdx) => (
                                        <div key={itemIdx} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                          <span style={{ color: '#af1daa', fontWeight: '800', fontSize: '1.1rem' }}>•</span>
                                          <input 
                                            type="text"
                                            value={item}
                                            onChange={(e) => {
                                              const val = e.target.value;
                                              setEditorBlocks(prev => {
                                                const copy = [...prev];
                                                const items = [...(copy[index].items || [])];
                                                items[itemIdx] = val;
                                                copy[index] = { ...copy[index], items };
                                                return copy;
                                              });
                                            }}
                                            placeholder={`Elemento ${itemIdx + 1}...`}
                                            style={{ flex: 1, padding: '0.45rem 0.75rem', border: '1px solid #E2E8F0', borderRadius: '4px', fontSize: '0.9rem', color: '#1E1B4B' }}
                                          />
                                          <button 
                                            type="button"
                                            onClick={() => {
                                              setEditorBlocks(prev => {
                                                const copy = [...prev];
                                                const items = (copy[index].items || []).filter((_, i) => i !== itemIdx);
                                                copy[index] = { ...copy[index], items };
                                                return copy;
                                              });
                                            }}
                                            style={{ border: 'none', background: 'none', color: '#94A3B8', cursor: 'pointer', padding: '0.2rem' }}
                                            title="Quitar elemento"
                                          >
                                            <X size={16} />
                                          </button>
                                        </div>
                                      ))}
                                      <button 
                                        type="button"
                                        onClick={() => {
                                          setEditorBlocks(prev => {
                                            const copy = [...prev];
                                            const items = [...(copy[index].items || []), 'Nuevo punto o recomendación'];
                                            copy[index] = { ...copy[index], items };
                                            return copy;
                                          });
                                        }}
                                        style={{ 
                                          alignSelf: 'flex-start', 
                                          background: 'none', 
                                          border: '1px dashed #af1daa', 
                                          color: '#af1daa', 
                                          borderRadius: '4px', 
                                          padding: '0.35rem 0.75rem', 
                                          fontSize: '0.8rem', 
                                          fontWeight: '700', 
                                          cursor: 'pointer', 
                                          display: 'flex', 
                                          alignItems: 'center', 
                                          gap: '0.3rem', 
                                          marginTop: '0.25rem' 
                                        }}
                                      >
                                        <Plus size={14} /> + Agregar elemento a la lista
                                      </button>
                                    </div>
                                  )}

                                  {/* 6. BLOQUE DE IMAGEN */}
                                  {block.type === 'image' && (
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                                      <div style={{ display: 'flex', gap: '0.5rem' }}>
                                        <input 
                                          type="text"
                                          value={block.imageUrl || ''}
                                          onChange={(e) => {
                                            const val = e.target.value;
                                            setEditorBlocks(prev => {
                                              const copy = [...prev];
                                              copy[index] = { ...copy[index], imageUrl: val };
                                              return copy;
                                            });
                                          }}
                                          placeholder="URL de la imagen (o presiona Subir)..."
                                          style={{ flex: 1, padding: '0.6rem 0.75rem', border: '1px solid #E2E8F0', borderRadius: '6px', fontSize: '0.85rem' }}
                                        />
                                        <label style={{ backgroundColor: '#FAF5FF', border: '1px solid #af1daa', color: '#af1daa', padding: '0.6rem 1rem', borderRadius: '6px', fontSize: '0.85rem', fontWeight: '700', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                                          <Camera size={16} /> Subir Foto
                                          <input 
                                            type="file" 
                                            accept="image/*" 
                                            style={{ display: 'none' }}
                                            onChange={async (e) => {
                                              const file = e.target.files?.[0];
                                              if (file) {
                                                try {
                                                  const opt = await optimizeImageForWeb(file, { maxWidth: 1200, maxHeight: 1200, quality: 0.82 });
                                                  const serverUrl = await uploadImageToServer(opt.base64, 'articulos');
                                                  setEditorBlocks(prev => {
                                                    const copy = [...prev];
                                                    copy[index] = { ...copy[index], imageUrl: serverUrl };
                                                    return copy;
                                                  });
                                                } catch (err) {
                                                  console.error('Error al optimizar/subir imagen de bloque:', err);
                                                }
                                              }
                                            }}
                                          />
                                        </label>
                                      </div>
                                      {block.imageUrl && (
                                        <img src={block.imageUrl} alt="Vista previa" style={{ width: '100%', maxHeight: '240px', objectFit: 'cover', borderRadius: '6px' }} />
                                      )}
                                      <input 
                                        type="text"
                                        value={block.imageCaption || ''}
                                        onChange={(e) => {
                                          const val = e.target.value;
                                          setEditorBlocks(prev => {
                                            const copy = [...prev];
                                            copy[index] = { ...copy[index], imageCaption: val };
                                            return copy;
                                          });
                                        }}
                                        placeholder="Pie de foto explicativo (opcional)..."
                                        style={{ padding: '0.5rem 0.75rem', border: '1px solid #E2E8F0', borderRadius: '4px', fontSize: '0.85rem', color: '#64748B', fontStyle: 'italic' }}
                                      />
                                    </div>
                                  )}
                                </div>

                                {/* BARRA DE ACCIÓN PARA INSERTAR BLOQUE INMEDIATAMENTE DEBAJO */}
                                <div style={{ marginTop: '1rem', paddingTop: '0.75rem', borderTop: '1px dashed #E2E8F0', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
                                  <span style={{ fontSize: '0.73rem', color: '#94A3B8', fontWeight: '700' }}>
                                    + Insertar bloque debajo:
                                  </span>
                                  <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                                    {[
                                      { label: 'Párrafo', type: 'paragraph' as ArticleBlockType, icon: <Type size={12} /> },
                                      { label: 'Cita', type: 'quote' as ArticleBlockType, icon: <Quote size={12} /> },
                                      { label: 'Tarjetas 2 Col', type: 'cards' as ArticleBlockType, icon: <Columns2 size={12} /> },
                                      { label: 'Subtítulo', type: 'heading' as ArticleBlockType, icon: <Heading2 size={12} /> },
                                      { label: 'Lista', type: 'list' as ArticleBlockType, icon: <List size={12} /> },
                                      { label: 'Imagen', type: 'image' as ArticleBlockType, icon: <Camera size={12} /> },
                                    ].map((btnItem, bI) => (
                                      <button 
                                        key={bI}
                                        type="button"
                                        onClick={() => {
                                          const newId = `blk-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`;
                                          let newBlock: ArticleBlock;
                                          if (btnItem.type === 'paragraph') newBlock = { id: newId, type: 'paragraph', text: '' };
                                          else if (btnItem.type === 'quote') newBlock = { id: newId, type: 'quote', text: '' };
                                          else if (btnItem.type === 'cards') newBlock = { id: newId, type: 'cards', card1Title: 'Título Tarjeta 1', card1Text: '', card2Title: 'Título Tarjeta 2', card2Text: '' };
                                          else if (btnItem.type === 'heading') newBlock = { id: newId, type: 'heading', text: 'Nuevo Subtítulo' };
                                          else if (btnItem.type === 'list') newBlock = { id: newId, type: 'list', items: ['Punto 1', 'Punto 2'] };
                                          else newBlock = { id: newId, type: 'image', imageUrl: '/Fotos/Imagen para Inicio - 02.webp', imageCaption: '' };

                                          setEditorBlocks(prev => {
                                            const copy = [...prev];
                                            copy.splice(index + 1, 0, newBlock);
                                            return copy;
                                          });
                                        }}
                                        style={{ 
                                          backgroundColor: '#F8FAFC', 
                                          color: '#475569', 
                                          border: '1px solid #CBD5E1', 
                                          padding: '0.25rem 0.55rem', 
                                          borderRadius: '4px', 
                                          fontSize: '0.72rem', 
                                          fontWeight: '600', 
                                          cursor: 'pointer',
                                          display: 'inline-flex',
                                          alignItems: 'center',
                                          gap: '0.25rem'
                                        }}
                                      >
                                        {btnItem.icon} {btnItem.label}
                                      </button>
                                    ))}
                                  </div>
                                </div>

                              </div>
                            );
                          })}

                          {/* CAJA PRINCIPAL PARA AGREGAR NUEVO BLOQUE AL FINAL DEL ARTÍCULO */}
                          <div style={{ border: '2px dashed #CBD5E1', borderRadius: '8px', padding: '1.5rem', textAlign: 'center', backgroundColor: '#FAF5FF' }}>
                            <span style={{ display: 'block', fontSize: '0.85rem', fontWeight: '800', color: '#1E1B4B', marginBottom: '0.75rem', letterSpacing: '0.5px' }}>
                              + AGREGAR NUEVO BLOQUE AL ARTÍCULO
                            </span>
                            <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '0.65rem' }}>
                              {[
                                { label: '+ Párrafo', type: 'paragraph' as ArticleBlockType, icon: <Type size={14} /> },
                                { label: '+ Cita Estratégica', type: 'quote' as ArticleBlockType, icon: <Quote size={14} /> },
                                { label: '+ Tarjetas (2 Col)', type: 'cards' as ArticleBlockType, icon: <Columns2 size={14} /> },
                                { label: '+ Subtítulo', type: 'heading' as ArticleBlockType, icon: <Heading2 size={14} /> },
                                { label: '+ Lista de Puntos', type: 'list' as ArticleBlockType, icon: <List size={14} /> },
                                { label: '+ Imagen', type: 'image' as ArticleBlockType, icon: <Camera size={14} /> },
                              ].map((addBtn, aI) => (
                                <button 
                                  key={aI}
                                  type="button"
                                  onClick={() => {
                                    const newId = `blk-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`;
                                    let newBlock: ArticleBlock;
                                    if (addBtn.type === 'paragraph') newBlock = { id: newId, type: 'paragraph', text: '' };
                                    else if (addBtn.type === 'quote') newBlock = { id: newId, type: 'quote', text: 'inserta aquí una cita estratégica que resalte la visión del autor' };
                                    else if (addBtn.type === 'cards') newBlock = { id: newId, type: 'cards', card1Title: 'Nuevo Pilar 1', card1Text: '', card2Title: 'Nuevo Pilar 2', card2Text: '' };
                                    else if (addBtn.type === 'heading') newBlock = { id: newId, type: 'heading', text: 'Nuevo Subtítulo' };
                                    else if (addBtn.type === 'list') newBlock = { id: newId, type: 'list', items: ['Punto o lineamiento clave 1', 'Punto o lineamiento clave 2'] };
                                    else newBlock = { id: newId, type: 'image', imageUrl: '/Fotos/Imagen para Inicio - 02.webp', imageCaption: 'Pie de foto descriptivo' };

                                    setEditorBlocks(prev => [...prev, newBlock]);
                                  }}
                                  style={{ 
                                    backgroundColor: '#FFFFFF', 
                                    color: '#af1daa', 
                                    border: '1px solid #af1daa', 
                                    padding: '0.5rem 0.95rem', 
                                    borderRadius: '6px', 
                                    fontSize: '0.82rem', 
                                    fontWeight: '700', 
                                    cursor: 'pointer',
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: '0.4rem',
                                    boxShadow: '0 2px 6px rgba(175, 29, 170, 0.08)'
                                  }}
                                >
                                  {addBtn.icon} {addBtn.label}
                                </button>
                              ))}
                            </div>
                          </div>

                        </div>

                      </div>

                      {/* COLUMNA DERECHA: CONFIGURACIÓN, AUTOR & BOTONES DE PUBLICACIÓN (IDÉNTICO FOTO 1) */}
                      <div style={{ backgroundColor: '#FAF5FF', padding: '1.75rem', borderRadius: '12px', border: '1px solid #E2E8F0' }}>
                        
                        {/* ESTADO DE PUBLICACIÓN (DROPDOWN UX/UI PERSONALIZADO) */}
                        <div style={{ marginBottom: '1.75rem', position: 'relative' }}>
                          <label style={{ display: 'block', color: '#1E1B4B', fontSize: '0.75rem', fontWeight: '700', letterSpacing: '0.5px', marginBottom: '0.5rem' }}>
                            ESTADO DE PUBLICACIÓN
                          </label>
                          {(() => {
                            const statusOptions = [
                              { value: 'Publicado', label: 'Publicado Inmediatamente', desc: 'Visible en el portal público', dot: '#22C55E', bg: 'rgba(34, 197, 94, 0.12)' },
                              { value: 'Borrador', label: 'Borrador', desc: 'Guardado privado en intranet', dot: '#F59E0B', bg: 'rgba(245, 158, 11, 0.14)' },
                              { value: 'Programado', label: 'Programado', desc: 'Listo para lanzamiento', dot: '#af1daa', bg: 'rgba(175, 29, 170, 0.12)' },
                            ];
                            const currentOpt = statusOptions.find(o => o.value === editorStatus) || statusOptions[0];
                            return (
                              <div style={{ position: 'relative' }}>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setIsStatusDropdownOpen(prev => !prev);
                                    setIsCategoryDropdownOpen(false);
                                  }}
                                  style={{
                                    width: '100%',
                                    padding: '0.72rem 0.9rem',
                                    border: isStatusDropdownOpen ? '1.5px solid #af1daa' : '1px solid #CBD5E1',
                                    borderRadius: '10px',
                                    backgroundColor: '#FFFFFF',
                                    color: '#1E1B4B',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'space-between',
                                    gap: '0.6rem',
                                    cursor: 'pointer',
                                    boxShadow: isStatusDropdownOpen ? '0 0 0 3px rgba(175, 29, 170, 0.12)' : '0 2px 6px rgba(15, 23, 42, 0.04)',
                                    transition: 'all 0.2s ease'
                                  }}
                                >
                                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.55rem', fontSize: '0.86rem', fontWeight: '700', color: '#1E1B4B' }}>
                                    <span style={{
                                      width: '10px',
                                      height: '10px',
                                      borderRadius: '50%',
                                      backgroundColor: currentOpt.dot,
                                      boxShadow: `0 0 0 3px ${currentOpt.bg}`,
                                      flexShrink: 0
                                    }} />
                                    {currentOpt.label}
                                  </span>
                                  <ChevronDown
                                    size={17}
                                    style={{
                                      color: '#af1daa',
                                      transform: isStatusDropdownOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                                      transition: 'transform 0.2s ease',
                                      flexShrink: 0
                                    }}
                                  />
                                </button>

                                {isStatusDropdownOpen && (
                                  <div style={{
                                    position: 'absolute',
                                    top: 'calc(100% + 6px)',
                                    left: 0,
                                    right: 0,
                                    backgroundColor: '#FFFFFF',
                                    borderRadius: '12px',
                                    border: '1px solid #E2E8F0',
                                    boxShadow: '0 16px 36px rgba(15, 23, 42, 0.14)',
                                    padding: '0.4rem',
                                    zIndex: 60,
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: '0.2rem'
                                  }}>
                                    {statusOptions.map((opt) => {
                                      const selected = editorStatus === opt.value;
                                      return (
                                        <button
                                          key={opt.value}
                                          type="button"
                                          onClick={() => {
                                            setEditorStatus(opt.value);
                                            setIsStatusDropdownOpen(false);
                                          }}
                                          style={{
                                            width: '100%',
                                            textAlign: 'left',
                                            padding: '0.6rem 0.75rem',
                                            borderRadius: '8px',
                                            border: 'none',
                                            backgroundColor: selected ? '#FAF5FF' : 'transparent',
                                            cursor: 'pointer',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'space-between',
                                            gap: '0.5rem',
                                            transition: 'background-color 0.15s ease'
                                          }}
                                          onMouseEnter={(e) => { if (!selected) e.currentTarget.style.backgroundColor = '#F8FAFC'; }}
                                          onMouseLeave={(e) => { if (!selected) e.currentTarget.style.backgroundColor = 'transparent'; }}
                                        >
                                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                                            <span style={{ width: '9px', height: '9px', borderRadius: '50%', backgroundColor: opt.dot, flexShrink: 0 }} />
                                            <div>
                                              <div style={{ fontSize: '0.83rem', fontWeight: selected ? '800' : '600', color: selected ? '#af1daa' : '#1E1B4B', lineHeight: 1.25 }}>
                                                {opt.label}
                                              </div>
                                              <div style={{ fontSize: '0.7rem', color: '#64748B', fontWeight: '500', marginTop: '2px' }}>
                                                {opt.desc}
                                              </div>
                                            </div>
                                          </div>
                                          {selected && <CheckCircle2 size={16} style={{ color: '#af1daa', flexShrink: 0 }} />}
                                        </button>
                                      );
                                    })}
                                  </div>
                                )}
                              </div>
                            );
                          })()}

                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.75rem', color: '#334155', fontSize: '0.85rem', fontWeight: '600' }}>
                            <Calendar size={16} style={{ color: '#af1daa' }} />
                            <span>{(!editingArticle?.date || editingArticle.date === '15 de Diciembre, 2026') ? formatLongDateEs() : editingArticle.date}</span>
                          </div>
                        </div>

                        {/* DETALLES DEL AUTOR */}
                        <div style={{ marginBottom: '1.75rem', borderTop: '1px solid #E2E8F0', paddingTop: '1.25rem' }}>
                          <label style={{ display: 'block', color: '#1E1B4B', fontSize: '0.75rem', fontWeight: '700', letterSpacing: '0.5px', marginBottom: '0.75rem' }}>
                            DETALLES DEL AUTOR
                          </label>
                          
                          <div style={{ marginBottom: '0.85rem' }}>
                            <span style={{ display: 'block', color: '#64748B', fontSize: '0.7rem', fontWeight: '700', marginBottom: '0.25rem' }}>NOMBRE DEL AUTOR</span>
                            <input 
                              id="input-article-author"
                              key={editingArticle ? editingArticle.author : 'new-author'}
                              type="text" 
                              placeholder="Ej. Sheila Silva Mayo" 
                              defaultValue={editingArticle ? editingArticle.author : ''}
                              style={{ width: '100%', padding: '0.6rem 0.75rem', border: '1px solid #E2E8F0', borderRadius: '6px', fontSize: '0.85rem', backgroundColor: '#FFFFFF', color: '#1E1B4B', fontWeight: '600', boxSizing: 'border-box' }}
                            />
                          </div>

                          <div>
                            <span style={{ display: 'block', color: '#64748B', fontSize: '0.7rem', fontWeight: '700', marginBottom: '0.25rem' }}>CARGO</span>
                            <input 
                              id="input-article-role"
                              key={editingArticle ? editingArticle.role : 'new-author-role'}
                              type="text" 
                              placeholder="Ej. Abogado de LG ABOGADOS" 
                              defaultValue={editingArticle ? editingArticle.role : ''}
                              style={{ width: '100%', padding: '0.6rem 0.75rem', border: '1px solid #E2E8F0', borderRadius: '6px', fontSize: '0.85rem', backgroundColor: '#FFFFFF', color: '#1E1B4B', fontWeight: '600', boxSizing: 'border-box' }}
                            />
                          </div>
                        </div>

                        {/* ETIQUETAS / CATEGORÍA CONECTADAS AL CATÁLOGO PÚBLICO (DROPDOWN PERSONALIZADO) */}
                        <div style={{ marginBottom: '2rem', borderTop: '1px solid #E2E8F0', paddingTop: '1.25rem', position: 'relative' }}>
                          <label style={{ display: 'block', color: '#1E1B4B', fontSize: '0.75rem', fontWeight: '700', letterSpacing: '0.5px', marginBottom: '0.75rem' }}>
                            ETIQUETAS / CATEGORÍA
                          </label>

                          <div style={{ position: 'relative', marginBottom: '1rem' }}>
                            <button
                              type="button"
                              onClick={() => {
                                setIsCategoryDropdownOpen(prev => !prev);
                                setIsStatusDropdownOpen(false);
                              }}
                              style={{
                                width: '100%',
                                padding: '0.7rem 0.9rem',
                                border: isCategoryDropdownOpen ? '1.5px solid #af1daa' : '1px solid #CBD5E1',
                                borderRadius: '10px',
                                backgroundColor: '#FFFFFF',
                                color: '#1E1B4B',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                gap: '0.5rem',
                                cursor: 'pointer',
                                boxShadow: isCategoryDropdownOpen ? '0 0 0 3px rgba(175, 29, 170, 0.12)' : '0 2px 6px rgba(15, 23, 42, 0.04)',
                                transition: 'all 0.2s ease'
                              }}
                            >
                              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', fontWeight: '700', color: '#1E1B4B' }}>
                                <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#af1daa', flexShrink: 0 }} />
                                {editorCategory}
                              </span>
                              <ChevronDown
                                size={17}
                                style={{
                                  color: '#af1daa',
                                  transform: isCategoryDropdownOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                                  transition: 'transform 0.2s ease',
                                  flexShrink: 0
                                }}
                              />
                            </button>

                            {isCategoryDropdownOpen && (
                              <div style={{
                                position: 'absolute',
                                top: 'calc(100% + 6px)',
                                left: 0,
                                right: 0,
                                maxHeight: '240px',
                                overflowY: 'auto',
                                backgroundColor: '#FFFFFF',
                                borderRadius: '12px',
                                border: '1px solid #E2E8F0',
                                boxShadow: '0 16px 36px rgba(15, 23, 42, 0.14)',
                                padding: '0.35rem',
                                zIndex: 60
                              }}>
                                {[
                                  'Gestión de Riesgos',
                                  'Compliance',
                                  'Buen Gobierno Corporativo',
                                  'ESG',
                                  'Anti-Corrupción',
                                  'SAGRILAFT & PTEE',
                                  'Ética e Integridad',
                                  'Compliance Penal',
                                  'Tax Compliance',
                                  'Protección de Datos'
                                ].map((catName) => {
                                  const selected = editorCategory === catName;
                                  return (
                                    <button
                                      key={catName}
                                      type="button"
                                      onClick={() => {
                                        setEditorCategory(catName);
                                        setIsCategoryDropdownOpen(false);
                                      }}
                                      style={{
                                        width: '100%',
                                        textAlign: 'left',
                                        padding: '0.55rem 0.75rem',
                                        borderRadius: '8px',
                                        border: 'none',
                                        backgroundColor: selected ? '#FAF5FF' : 'transparent',
                                        color: selected ? '#af1daa' : '#334155',
                                        fontWeight: selected ? '700' : '600',
                                        fontSize: '0.83rem',
                                        cursor: 'pointer',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'space-between',
                                        gap: '0.5rem'
                                      }}
                                      onMouseEnter={(e) => { if (!selected) e.currentTarget.style.backgroundColor = '#F8FAFC'; }}
                                      onMouseLeave={(e) => { if (!selected) e.currentTarget.style.backgroundColor = 'transparent'; }}
                                    >
                                      <span>{catName}</span>
                                      {selected && <CheckCircle2 size={15} style={{ color: '#af1daa', flexShrink: 0 }} />}
                                    </button>
                                  );
                                })}
                              </div>
                            )}
                          </div>
                        </div>

                        {/* BOTONES DE ACCIÓN FUNCIONALES */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.5rem' }}>
                          <button 
                            type="button"
                            onClick={async () => {
                              const titleVal = (document.getElementById('input-article-title') as HTMLInputElement)?.value?.trim();
                              const authorVal = (document.getElementById('input-article-author') as HTMLInputElement)?.value?.trim();
                              const roleVal = (document.getElementById('input-article-role') as HTMLInputElement)?.value?.trim();
                              const catVal = editorCategory || 'Gestión de Riesgos';
                              const statusVal = editorStatus || 'Publicado';

                              const newTitle = titleVal || (editingArticle ? editingArticle.title : "NUEVA PUBLICACIÓN");
                              const newAuthor = authorVal || (editingArticle ? editingArticle.author : "WIC COLOMBIA");
                              const newRole = roleVal || (editingArticle ? editingArticle.role : "ESPECIALISTA EN COMPLIANCE");
                              let newImg = articleCover || editingArticle?.image || "/Fotos/Imagen para Inicio - 02.webp";

                              const firstP = editorBlocks.find(b => b.type === 'paragraph')?.text || '';
                              const firstQuote = editorBlocks.find(b => b.type === 'quote')?.text || '';
                              const secondP = editorBlocks.filter(b => b.type === 'paragraph')[1]?.text || '';
                              const firstCards = editorBlocks.find(b => b.type === 'cards');
                              const thirdP = editorBlocks.filter(b => b.type === 'paragraph')[2]?.text || '';

                              const summaryVal = firstP.length > 0 ? (firstP.slice(0, 180) + "...") : "Publicación sobre ética y cumplimiento normativo.";

                              try {
                                if (newImg.startsWith('data:image/')) {
                                  newImg = await uploadImageToServer(newImg, 'articulos');
                                  setArticleCover(newImg);
                                }
                                newImg = buildImageUrlWithMeta(newImg, coverPos.x, coverPos.y, coverFormat);

                                const isNewArt = !editingArticle || isPreviewUnsavedNew || editingArticle.id === 'preview-current';
                                const validDate = (!editingArticle?.date || editingArticle.date === '15 de Diciembre, 2026' || editingArticle.date === 'Hoy')
                                  ? formatLongDateEs()
                                  : editingArticle.date;

                                const articlePayload: Article = {
                                  id: isNewArt ? `new-${Date.now()}` : editingArticle!.id,
                                  title: newTitle,
                                  category: catVal,
                                  categories: [catVal],
                                  author: newAuthor,
                                  authorPhoto: editingArticle?.authorPhoto || "/Fotos/Miembros/ADRIANA PATRICIA GOMEZ BARAJAS.webp",
                                  role: newRole,
                                  date: validDate,
                                  readTime: "4 min de lectura",
                                  summary: summaryVal,
                                  image: newImg,
                                  status: statusVal,
                                  blocks: editorBlocks,
                                  content: firstP,
                                  quote: firstQuote,
                                  paragraph2: secondP,
                                  card1Title: firstCards?.card1Title,
                                  card1Text: firstCards?.card1Text,
                                  card2Title: firstCards?.card2Title,
                                  card2Text: firstCards?.card2Text,
                                  paragraph3: thirdP
                                };

                                await saveArticulo({ ...articlePayload, db_id: isNewArt ? undefined : (editingArticle as any)?.db_id, slug: isNewArt ? undefined : (editingArticle as any)?.slug }, { isNew: isNewArt });
                                const freshArts = await getArticulos(true);
                                if (freshArts.length > 0) setArticlesList(freshArts);
                                setIsPreviewUnsavedNew(false);

                                showAdminToast(
                                  statusVal === 'Borrador' ? '¡Borrador guardado exitosamente!' : '¡Artículo publicado exitosamente!',
                                  `"${newTitle}" ya está guardado en la base de datos de WIC.`,
                                  'success'
                                );
                                setAdminSubTab('blog-list');
                              } catch (err) {
                                console.error("Error al persistir artículo en MySQL:", err);
                                showAdminToast('Error al publicar artículo', err instanceof Error ? err.message : 'Error de conexión con la base de datos.', 'error');
                              }
                            }}
                            style={{ 
                              width: '100%', 
                              padding: '0.85rem', 
                              backgroundColor: '#af1daa', 
                              color: '#FFFFFF', 
                              border: 'none', 
                              borderRadius: '6px', 
                              fontWeight: '700', 
                              fontSize: '0.9rem',
                              letterSpacing: '1px',
                              cursor: 'pointer',
                              boxShadow: '0 4px 12px rgba(175, 29, 170, 0.3)'
                            }}
                          >
                            PUBLICAR
                          </button>

                          <button 
                            type="button"
                            onClick={async () => {
                              const titleVal = (document.getElementById('input-article-title') as HTMLInputElement)?.value?.trim();
                              const authorVal = (document.getElementById('input-article-author') as HTMLInputElement)?.value?.trim();
                              const roleVal = (document.getElementById('input-article-role') as HTMLInputElement)?.value?.trim();
                              const catVal = editorCategory || 'Gestión de Riesgos';

                              const newTitle = titleVal || (editingArticle ? editingArticle.title : "BORRADOR DE PUBLICACIÓN");
                              const newAuthor = authorVal || (editingArticle ? editingArticle.author : "WIC COLOMBIA");
                              const newRole = roleVal || (editingArticle ? editingArticle.role : "ESPECIALISTA EN COMPLIANCE");
                              let newImg = articleCover || editingArticle?.image || "/Fotos/Imagen para Inicio - 02.webp";

                              const firstP = editorBlocks.find(b => b.type === 'paragraph')?.text || '';
                              const firstQuote = editorBlocks.find(b => b.type === 'quote')?.text || '';
                              const secondP = editorBlocks.filter(b => b.type === 'paragraph')[1]?.text || '';
                              const firstCards = editorBlocks.find(b => b.type === 'cards');
                              const thirdP = editorBlocks.filter(b => b.type === 'paragraph')[2]?.text || '';

                              const summaryVal = firstP.length > 0 ? (firstP.slice(0, 180) + "...") : "Borrador en desarrollo...";

                              try {
                                if (newImg.startsWith('data:image/')) {
                                  newImg = await uploadImageToServer(newImg, 'articulos');
                                  setArticleCover(newImg);
                                }
                                newImg = buildImageUrlWithMeta(newImg, coverPos.x, coverPos.y, coverFormat);

                                const isNewArt = !editingArticle || isPreviewUnsavedNew || editingArticle.id === 'preview-current';
                                const validDate = (!editingArticle?.date || editingArticle.date === '15 de Diciembre, 2026' || editingArticle.date === 'Hoy')
                                  ? formatLongDateEs()
                                  : editingArticle.date;

                                const draftPayload: Article = {
                                  id: isNewArt ? `draft-${Date.now()}` : editingArticle!.id,
                                  title: newTitle,
                                  category: catVal,
                                  categories: [catVal],
                                  author: newAuthor,
                                  authorPhoto: editingArticle?.authorPhoto || "/Fotos/Miembros/ADRIANA PATRICIA GOMEZ BARAJAS.webp",
                                  role: newRole,
                                  date: validDate,
                                  readTime: "4 min de lectura",
                                  summary: summaryVal,
                                  image: newImg,
                                  status: "Borrador",
                                  blocks: editorBlocks,
                                  content: firstP,
                                  quote: firstQuote,
                                  paragraph2: secondP,
                                  card1Title: firstCards?.card1Title,
                                  card1Text: firstCards?.card1Text,
                                  card2Title: firstCards?.card2Title,
                                  card2Text: firstCards?.card2Text,
                                  paragraph3: thirdP
                                };

                                await saveArticulo({ ...draftPayload, db_id: isNewArt ? undefined : (editingArticle as any)?.db_id, slug: isNewArt ? undefined : (editingArticle as any)?.slug }, { isNew: isNewArt });
                                const freshArts = await getArticulos(true);
                                if (freshArts.length > 0) setArticlesList(freshArts);
                                setIsPreviewUnsavedNew(false);

                                showAdminToast('¡Borrador guardado exitosamente!', `"${newTitle}" quedó almacenado en la base de datos.`, 'success');
                                setAdminSubTab('blog-list');
                              } catch (err) {
                                console.error("Error al persistir borrador en MySQL:", err);
                                showAdminToast('Error al guardar borrador', err instanceof Error ? err.message : 'Error de conexión con la base de datos.', 'error');
                              }
                            }}
                            style={{ 
                              width: '100%', 
                              padding: '0.85rem', 
                              backgroundColor: 'transparent', 
                              color: '#af1daa', 
                              border: '1.5px solid #af1daa', 
                              borderRadius: '6px', 
                              fontWeight: '700', 
                              fontSize: '0.9rem',
                              letterSpacing: '1px',
                              cursor: 'pointer' 
                            }}
                          >
                            GUARDAR (BORRADOR)
                          </button>
                        </div>

                        <div style={{ textAlign: 'center' }}>
                          <a 
                            href="#preview" 
                            onClick={(e) => { 
                              e.preventDefault(); 
                              const titleVal = (document.getElementById('input-article-title') as HTMLInputElement)?.value?.trim() || editingArticle?.title || "Vista Previa de Entrada";
                              const authorVal = (document.getElementById('input-article-author') as HTMLInputElement)?.value?.trim() || editingArticle?.author || "WIC COLOMBIA";
                              const roleVal = (document.getElementById('input-article-role') as HTMLInputElement)?.value?.trim() || editingArticle?.role || "Líder de Cumplimiento";
                              const catVal = editorCategory || editingArticle?.category || "Gestión de Riesgos";

                              const firstP = editorBlocks.find(b => b.type === 'paragraph')?.text || '';
                              const firstQuote = editorBlocks.find(b => b.type === 'quote')?.text || '';
                              const secondP = editorBlocks.filter(b => b.type === 'paragraph')[1]?.text || '';
                              const firstCards = editorBlocks.find(b => b.type === 'cards');
                              const thirdP = editorBlocks.filter(b => b.type === 'paragraph')[2]?.text || '';

                              const rawCover = articleCover || editingArticle?.image || "/Fotos/Imagen para Inicio - 02.webp";
                              const framedCover = buildImageUrlWithMeta(rawCover, coverPos.x, coverPos.y, coverFormat);
                              const validDate = (!editingArticle?.date || editingArticle.date === '15 de Diciembre, 2026')
                                ? formatLongDateEs()
                                : editingArticle.date;

                              const previewArt: Article = {
                                ...(editingArticle || {}),
                                id: editingArticle?.id || 'preview-current',
                                title: titleVal,
                                category: catVal,
                                categories: [catVal],
                                author: authorVal,
                                authorPhoto: editingArticle?.authorPhoto || "/Fotos/Miembros/ADRIANA PATRICIA GOMEZ BARAJAS.webp",
                                role: roleVal,
                                date: validDate,
                                readTime: "4 min de lectura",
                                summary: firstP.slice(0, 180) + "...",
                                image: framedCover,
                                status: editorStatus || "Publicado",
                                blocks: editorBlocks,
                                content: firstP,
                                quote: firstQuote,
                                paragraph2: secondP,
                                card1Title: firstCards?.card1Title,
                                card1Text: firstCards?.card1Text,
                                card2Title: firstCards?.card2Title,
                                card2Text: firstCards?.card2Text,
                                paragraph3: thirdP
                              };

                              if (!editingArticle) {
                                setIsPreviewUnsavedNew(true);
                              }
                              setEditingArticle(previewArt);
                              setAdminPreviewOrigin('blog-editor');
                              setSelectedArticle(previewArt);
                              setActiveTab('contenido');
                              window.scrollTo({ top: 0, behavior: 'smooth' });
                            }} 
                            style={{ color: '#64748B', fontSize: '0.85rem', fontWeight: '600', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.4rem', cursor: 'pointer' }}
                          >
                            Ver vista previa pública <ExternalLink size={14} />
                          </a>
                        </div>

                      </div>

                    </div>
                  </div>
                )}

                <div style={{ marginTop: '2.5rem', textAlign: 'center', display: 'flex', justifyContent: 'center', gap: '2rem' }}>
                  {(adminSubTab === 'member-editor' || adminSubTab === 'blog-editor') && (
                    <button 
                      onClick={() => setAdminSubTab(adminSubTab === 'member-editor' ? 'members-list' : 'blog-list')}
                      style={{ background: 'none', border: 'none', color: '#af1daa', fontSize: '0.9rem', fontWeight: '700', cursor: 'pointer', textDecoration: 'underline' }}
                    >
                      ← Volver al Listado de {adminSubTab === 'member-editor' ? 'Miembros' : 'Blog'}
                    </button>
                  )}
                  <button 
                    onClick={() => {
                      setActiveTab('inicio');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    style={{ background: 'none', border: 'none', color: '#64748B', fontSize: '0.9rem', cursor: 'pointer', textDecoration: 'underline', display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}
                  >
                    <Globe size={16} /> Volver a la Web Pública de WIC
                  </button>
                </div>
              </main>
            </div>
          ) : (
            /* FORMULARIO DE LOGIN SI NO HA INICIADO SESIÓN */
            <div style={{ 
              backgroundColor: '#FCF8FF', 
              minHeight: '100vh', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              padding: '2rem 1rem'
            }}>
            <div style={{ 
              backgroundColor: '#FFFFFF', 
              width: '100%', 
              maxWidth: '430px', 
              borderRadius: '6px', 
              boxShadow: '0 10px 30px rgba(0,0,0,0.06)', 
              overflow: 'hidden',
              position: 'relative'
            }}>
              {/* FRANJA DE CORONA SUPERIOR MORADA */}
              <div style={{ height: '6px', backgroundColor: '#af1daa' }} />

              <div style={{ padding: '2.5rem 2rem 2.5rem 2rem' }}>
                <h1 style={{ 
                  color: '#1E1B4B', 
                  fontSize: '2.2rem', 
                  fontFamily: "'Montserrat', sans-serif", 
                  fontWeight: '600', 
                  marginBottom: '0.4rem' 
                }}>
                  Iniciar Sesión
                </h1>
                <p style={{ color: '#64748B', fontSize: '0.9rem', marginBottom: '1.75rem' }}>
                  Acceso exclusivo y seguro para administradores y directivas de WIC Colombia.
                </p>

                {isLoggedIn ? (
                  <div style={{ textAlign: 'center', padding: '1rem 0' }}>
                    <div style={{ 
                      width: '64px', 
                      height: '64px', 
                      backgroundColor: '#DCFCE7', 
                      color: '#166534', 
                      borderRadius: '50%', 
                      display: 'flex', 
                      alignItems: 'center', 
                      justifyContent: 'center', 
                      margin: '0 auto 1.25rem auto',
                      fontSize: '1.75rem',
                      fontWeight: 'bold',
                      boxShadow: '0 4px 14px rgba(22, 101, 52, 0.15)'
                    }}>
                      ✓
                    </div>
                    <span style={{ 
                      display: 'inline-block',
                      backgroundColor: '#F3E8FF',
                      color: '#af1daa',
                      padding: '0.3rem 0.85rem',
                      borderRadius: '9999px',
                      fontSize: '0.75rem',
                      fontWeight: '700',
                      letterSpacing: '0.5px',
                      textTransform: 'uppercase',
                      marginBottom: '0.6rem'
                    }}>
                      Sesión Activa
                    </span>
                    <h3 style={{ color: '#0F172A', marginBottom: '0.4rem', fontSize: '1.3rem', fontWeight: '800' }}>{currentAdminUser}</h3>
                    <p style={{ color: '#64748B', fontSize: '0.88rem', marginBottom: '1.75rem' }}>
                      Tu cuenta directiva se encuentra autenticada y lista para gestionar miembros y contenidos.
                    </p>
                    
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                      <button 
                        className="btn btn-fuchsia"
                        onClick={() => {
                          setAdminSubTab('dashboard');
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        style={{ width: '100%', backgroundColor: '#af1daa', padding: '0.85rem', fontWeight: '700', letterSpacing: '0.5px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}
                      >
                        <LayoutDashboard size={18} /> Ir al Panel de Control
                      </button>

                      <button 
                        onClick={handleLogout}
                        style={{ 
                          width: '100%', 
                          padding: '0.75rem', 
                          backgroundColor: 'transparent', 
                          color: '#EF4444', 
                          border: '1px solid #FCA5A5', 
                          borderRadius: '6px', 
                          fontWeight: '700', 
                          fontSize: '0.88rem', 
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '0.4rem',
                          transition: 'all 0.2s ease'
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#FEF2F2'}
                        onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                      >
                        <LogOut size={16} /> Cerrar Sesión
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleLogin}>
                    {/* MENSAJE DE ERROR SI CREDENCIALES SON INVÁLIDAS */}
                    {loginError && (
                      <div style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '0.65rem',
                        backgroundColor: '#FEF2F2',
                        border: '1px solid #FCA5A5',
                        borderRadius: '8px',
                        padding: '0.85rem 1rem',
                        marginBottom: '1.5rem',
                        color: '#991B1B',
                        fontSize: '0.85rem',
                        lineHeight: '1.4'
                      }}>
                        <AlertTriangle size={18} style={{ color: '#EF4444', flexShrink: 0, marginTop: '2px' }} />
                        <div>
                          <strong style={{ display: 'block', marginBottom: '0.15rem' }}>Acceso denegado</strong>
                          <span>{loginError}</span>
                        </div>
                      </div>
                    )}

                    {/* INPUT CORREO */}
                    <div style={{ marginBottom: '1.5rem' }}>
                      <label style={{ 
                        display: 'block', 
                        color: '#64748B', 
                        fontSize: '0.75rem', 
                        fontWeight: '700', 
                        letterSpacing: '0.5px',
                        marginBottom: '0.4rem',
                        textTransform: 'uppercase'
                      }}>
                        CORREO ELECTRÓNICO INSTITUCIONAL
                      </label>
                      <div style={{ position: 'relative' }}>
                        <input 
                          type="email"
                          required
                          value={loginEmail}
                          onChange={(e) => {
                            setLoginEmail(e.target.value);
                            if (loginError) setLoginError('');
                          }}
                          placeholder="admin@wiccolombia.com"
                          style={{ 
                            width: '100%', 
                            padding: '0.75rem 2.5rem 0.75rem 0.85rem', 
                            border: loginError ? '1.5px solid #EF4444' : '1px solid #E2E8F0', 
                            borderRadius: '6px', 
                            fontSize: '0.95rem',
                            backgroundColor: '#FAF5FF',
                            color: '#1E1B4B',
                            outline: 'none',
                            transition: 'border-color 0.2s ease'
                          }}
                        />
                        <Mail size={18} style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', color: '#94A3B8' }} />
                      </div>
                    </div>

                    {/* INPUT CONTRASEÑA */}
                    <div style={{ marginBottom: '1.5rem' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
                        <label style={{ 
                          color: '#64748B', 
                          fontSize: '0.75rem', 
                          fontWeight: '700', 
                          letterSpacing: '0.5px',
                          textTransform: 'uppercase'
                        }}>
                          CONTRASEÑA DIRECTIVA
                        </label>
                        <button
                          type="button"
                          onClick={() => showAdminToast('Recuperación de credenciales', 'Contacta al soporte institucional en informes@wiccolombia.com', 'success')}
                          style={{ background: 'none', border: 'none', color: '#af1daa', fontSize: '0.8rem', fontWeight: '600', cursor: 'pointer', padding: 0 }}
                        >
                          ¿Olvidó su clave?
                        </button>
                      </div>
                      <div style={{ position: 'relative' }}>
                        <input 
                          type={showPassword ? "text" : "password"}
                          required
                          value={loginPassword}
                          onChange={(e) => {
                            setLoginPassword(e.target.value);
                            if (loginError) setLoginError('');
                          }}
                          placeholder="Ingresa tu clave de acceso"
                          style={{ 
                            width: '100%', 
                            padding: '0.75rem 2.75rem 0.75rem 0.85rem', 
                            border: loginError ? '1.5px solid #EF4444' : '1px solid #E2E8F0', 
                            borderRadius: '6px', 
                            fontSize: '0.95rem',
                            backgroundColor: '#FAF5FF',
                            color: '#1E1B4B',
                            outline: 'none',
                            transition: 'border-color 0.2s ease'
                          }}
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          style={{
                            position: 'absolute',
                            right: '10px',
                            top: '50%',
                            transform: 'translateY(-50%)',
                            background: 'none',
                            border: 'none',
                            color: '#94A3B8',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            padding: '4px'
                          }}
                          title={showPassword ? "Ocultar contraseña" : "Ver contraseña"}
                        >
                          {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                        </button>
                      </div>
                    </div>

                    {/* CHECKBOX */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1.75rem' }}>
                      <input 
                        type="checkbox" 
                        id="remember" 
                        checked={rememberMe}
                        onChange={(e) => setRememberMe(e.target.checked)}
                        style={{ cursor: 'pointer', accentColor: '#af1daa', width: '16px', height: '16px' }} 
                      />
                      <label htmlFor="remember" style={{ color: '#64748B', fontSize: '0.85rem', cursor: 'pointer', userSelect: 'none' }}>
                        Recordar mi sesión en este dispositivo
                      </label>
                    </div>

                    {/* BOTÓN INGRESAR */}
                    <button 
                      type="submit"
                      disabled={isLoggingIn}
                      style={{ 
                        width: '100%', 
                        padding: '0.9rem', 
                        backgroundColor: '#af1daa', 
                        color: '#FFFFFF', 
                        border: 'none', 
                        borderRadius: '6px', 
                        fontSize: '0.92rem', 
                        fontWeight: '700', 
                        letterSpacing: '1px',
                        cursor: isLoggingIn ? 'wait' : 'pointer',
                        opacity: isLoggingIn ? 0.75 : 1,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '0.5rem',
                        boxShadow: '0 4px 14px rgba(175, 29, 170, 0.35)',
                        transition: 'all 0.2s ease'
                      }}
                      onMouseEnter={(e) => { if (!isLoggingIn) e.currentTarget.style.backgroundColor = '#90128c'; }}
                      onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#af1daa'}
                    >
                      <LockIcon size={16} /> {isLoggingIn ? 'VERIFICANDO ACCESO...' : <>INGRESAR AL PANEL <span>→</span></>}
                    </button>

                    {/* PIE DE SEGURIDAD INSTITUCIONAL */}
                    <div style={{ marginTop: '1.5rem', paddingTop: '1.25rem', borderTop: '1px solid #F1F5F9', textAlign: 'center' }}>
                      <p style={{ color: '#94A3B8', fontSize: '0.78rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.35rem', margin: 0 }}>
                        <ShieldCheck size={14} style={{ color: '#af1daa' }} /> Acceso protegido. Sistema de autenticación directiva WIC Colombia.
                      </p>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        )
      )}

        {/* ---------------------------------------------------- */}
        {/* PÁGINA 5: ERROR 404 - INFRACCIÓN DE RUTA DETECTADA  */}
        {/* ---------------------------------------------------- */}
        {activeTab === '404' && (
          <div className="fade-in" style={{ backgroundColor: '#0A1128', minHeight: 'calc(100vh - 75px)', color: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '4rem 1.5rem', position: 'relative', overflow: 'hidden' }}>
            {/* DECORACIÓN RADIAL EN EL FONDO */}
            <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '600px', height: '600px', background: 'radial-gradient(circle, rgba(175, 29, 170, 0.25) 0%, rgba(203, 84, 255, 0.1) 45%, rgba(10, 17, 40, 0) 70%)', pointerEvents: 'none' }} />

            <div style={{ maxWidth: '780px', width: '100%', textAlign: 'center', position: 'relative', zIndex: 2 }}>
              
              {/* CÓDIGO 404 CON GLOW DE GRADIENTE */}
              <div style={{ position: 'relative', display: 'inline-block', marginBottom: '1rem' }}>
                <span style={{ fontSize: '8rem', fontWeight: '900', background: 'linear-gradient(135deg, #af1daa, #eb54ff, #e6affc)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', lineHeight: 1, letterSpacing: '-2px' }}>
                  404
                </span>
                <span style={{ position: 'absolute', top: '-10px', right: '-25px', backgroundColor: '#af1daa', color: '#FFF', fontSize: '0.75rem', fontWeight: '800', padding: '0.35rem 0.75rem', borderRadius: '9999px', letterSpacing: '1px', textTransform: 'uppercase', boxShadow: '0 0 15px rgba(175,29,170,0.6)', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                  <AlertTriangle size={13} /> REVISIÓN WIC
                </span>
              </div>

              {/* TÍTULO Y DESCRIPCIÓN CON HUMOR DE COMPLIANCE */}
              <h1 style={{ fontSize: '2.4rem', fontWeight: '800', color: '#FFFFFF', marginBottom: '1rem', lineHeight: '1.2', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.6rem' }}>
                <ShieldAlert size={34} style={{ color: '#EB54FF' }} /> ¡Infracción de Ruta Detectada!
              </h1>
              <p style={{ color: '#94A3B8', fontSize: '1.1rem', maxWidth: '620px', margin: '0 auto 2.5rem', lineHeight: '1.7' }}>
                La página que estás buscando ha incurrido en un desvío de cumplimiento normativo o no existe en los registros oficiales de gobernanza de WIC Colombia.
              </p>

              {/* WIDGET INTERACTIVO DE AUDITORÍA DE RUTA */}
              <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.05)', backdropFilter: 'blur(10px)', border: '1px solid rgba(230, 175, 252, 0.25)', borderRadius: '1.25rem', padding: '2rem', marginBottom: '2.5rem', boxShadow: '0 20px 40px rgba(0,0,0,0.3)' }}>
                <h3 style={{ fontSize: '1.1rem', fontWeight: '700', color: '#E6AFFC', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                  <ShieldCheck size={22} style={{ color: '#EB54FF' }} /> Auditoría Automática de Enlace
                </h3>
                <p style={{ color: '#CBD5E1', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
                  Presiona el botón para ejecutar una verificación en tiempo real de la trazabilidad del enlace solicitante:
                </p>

                {auditProgress === null ? (
                  <button
                    onClick={runAuditDemo}
                    style={{ backgroundColor: '#af1daa', color: '#FFFFFF', border: 'none', padding: '0.85rem 2rem', borderRadius: '9999px', fontWeight: '800', fontSize: '0.9rem', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '0.5rem', boxShadow: '0 4px 15px rgba(175,29,170,0.4)', transition: 'transform 0.2s ease' }}
                    onMouseOver={(e) => (e.currentTarget.style.transform = 'scale(1.04)')}
                    onMouseOut={(e) => (e.currentTarget.style.transform = 'scale(1)')}
                  >
                    <Search size={18} /> Ejecutar Auditoría de Ruta
                  </button>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: '540px', margin: '0 auto' }}>
                    <div style={{ backgroundColor: 'rgba(255,255,255,0.1)', height: '12px', borderRadius: '9999px', overflow: 'hidden', border: '1px solid rgba(230,175,252,0.3)' }}>
                      <div style={{ width: `${auditProgress}%`, height: '100%', background: 'linear-gradient(90deg, #af1daa, #eb54ff, #e6affc)', transition: 'width 0.4s ease' }} />
                    </div>
                    <p style={{ color: auditProgress === 100 ? '#FCA5A5' : '#E6AFFC', fontSize: '0.85rem', fontWeight: '700', margin: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.4rem' }}>
                      {auditProgress === 100 ? <AlertTriangle size={16} /> : <Search size={16} />}
                      <span>{auditStatusText}</span>
                    </p>
                  </div>
                )}
              </div>

              {/* BOTONES DE NAVEGACIÓN Y RETORNO */}
              <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                <button
                  onClick={() => { setActiveTab('inicio'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  className="btn btn-fuchsia"
                  style={{ padding: '0.85rem 2rem', fontSize: '0.95rem' }}
                >
                  <Home size={18} /> Volver al Inicio
                </button>
                <button
                  onClick={() => { setActiveTab('miembros'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  style={{ backgroundColor: 'transparent', color: '#E6AFFC', border: '1px solid #EB54FF', padding: '0.85rem 1.8rem', borderRadius: '9999px', fontWeight: '700', fontSize: '0.95rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
                >
                  <Users size={18} /> Conocer Fundadoras
                </button>
                <button
                  onClick={() => { setActiveTab('contenido'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  style={{ backgroundColor: 'transparent', color: '#FFFFFF', border: '1px solid rgba(255,255,255,0.3)', padding: '0.85rem 1.8rem', borderRadius: '9999px', fontWeight: '700', fontSize: '0.95rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
                >
                  <BookOpen size={18} /> Leer Blog
                </button>
              </div>

            </div>
          </div>
        )}

      </main>

      {/* FOOTER (OCULTO EN VISTA LOGIN/ADMIN SEGÚN MAQUETA 07-LOGIN) */}
      {activeTab !== 'login' && (
        <footer style={{ 
          backgroundColor: activeTab === 'opentowork' ? '#07060A' : '#0A1128', 
          color: '#FFFFFF', 
          borderTop: activeTab === 'opentowork' ? '1px solid rgba(255, 255, 255, 0.08)' : '1px solid #1E293B', 
          padding: '4rem 1.5rem 2rem 1.5rem',
          transition: 'background-color 0.25s ease'
        }}>
          <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: '3rem', marginBottom: '3rem' }}>
              
              {/* COLUMNA 1: SOBRE WIC */}
              <div>
                <img 
                  src="/Logo/Logo WIC COL  (2).webp" 
                  alt="Logo WIC Colombia Footer" 
                  style={{ height: '55px', objectFit: 'contain', marginBottom: '1.25rem', filter: 'brightness(0) invert(1)' }} 
                />
                <p style={{ color: '#94A3B8', fontSize: '0.95rem', lineHeight: '1.6' }}>
                  Women in Compliance Colombia es la comunidad oficial de mujeres líderes dedicadas al fortalecimiento de la ética, el cumplimiento y el gobierno corporativo en el país.
                </p>
              </div>

              {/* COLUMNA 2: ENLACES RÁPIDOS */}
              <div>
                <h4 style={{ color: '#FFFFFF', fontSize: '1.1rem', marginBottom: '1.25rem' }}>Navegación</h4>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem', color: '#94A3B8', fontSize: '0.95rem' }}>
                  <li>
                    <a href="/" onClick={(e) => { if (isPlainLeftClick(e)) { e.preventDefault(); setActiveTab('inicio'); setViewingEventDetail(false); setSelectedArticle(null); window.scrollTo({top:0, behavior:'smooth'}); } }} style={{ color:'#94A3B8', textDecoration:'none' }}>
                      Inicio
                    </a>
                  </li>
                  <li>
                    <a href="/miembros" onClick={(e) => { if (isPlainLeftClick(e)) { e.preventDefault(); setActiveTab('miembros'); setViewingEventDetail(false); setSelectedArticle(null); window.scrollTo({top:0, behavior:'smooth'}); } }} style={{ color:'#94A3B8', textDecoration:'none' }}>
                      Afiliadas Fundadoras
                    </a>
                  </li>
                  <li>
                    <a href="/eventos" onClick={(e) => { if (isPlainLeftClick(e)) { e.preventDefault(); setActiveTab('eventos'); setViewingEventDetail(false); setSelectedArticle(null); window.scrollTo({top:0, behavior:'smooth'}); } }} style={{ color:'#94A3B8', textDecoration:'none' }}>
                      Eventos Previos & Próximos
                    </a>
                  </li>
                  <li>
                    <a href="/contenido" onClick={(e) => { if (isPlainLeftClick(e)) { e.preventDefault(); setActiveTab('contenido'); setViewingEventDetail(false); setSelectedArticle(null); window.scrollTo({top:0, behavior:'smooth'}); } }} style={{ color:'#94A3B8', textDecoration:'none' }}>
                      Contenidos & Artículos
                    </a>
                  </li>
                  <li>
                    <a href="/opentowork" onClick={(e) => { if (isPlainLeftClick(e)) { e.preventDefault(); setActiveTab('opentowork'); setViewingEventDetail(false); setSelectedArticle(null); window.scrollTo({top:0, behavior:'smooth'}); } }} style={{ color:'#94A3B8', textDecoration:'none' }}>
                      Open to Work
                    </a>
                  </li>
                  <li>
                    <a href="/unete" onClick={(e) => { if (isPlainLeftClick(e)) { e.preventDefault(); setActiveTab('unete'); setViewingEventDetail(false); setSelectedArticle(null); window.scrollTo({top:0, behavior:'smooth'}); } }} style={{ color:'#94A3B8', textDecoration:'none' }}>
                      Únete a WIC
                    </a>
                  </li>
                </ul>
              </div>

              {/* COLUMNA 3: CONTÁCTENOS & REDES SOCIALES (PÁGINA 5 DEL PDF) */}
              <div>
                <h4 style={{ color: '#FFFFFF', fontSize: '1.1rem', marginBottom: '1.25rem' }}>Contáctenos</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', color: '#94A3B8', fontSize: '0.95rem', marginBottom: '1.5rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <Phone size={18} style={{ color: '#af1daa' }} />
                    <span>Teléfono: <strong>3102173249</strong></span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <Mail size={18} style={{ color: '#af1daa' }} />
                    <span>Correo: <a href="mailto:informes@wiccolombia.com" style={{ color: 'inherit', textDecoration: 'none' }}><strong>informes@wiccolombia.com</strong></a></span>
                  </div>
                </div>

                <span style={{ color: '#FFFFFF', fontSize: '0.8rem', fontWeight: '700', letterSpacing: '1px', textTransform: 'uppercase', display: 'block', marginBottom: '0.75rem' }}>
                  REDES SOCIALES OFICIALES:
                </span>
                <div style={{ display: 'flex', gap: '0.75rem' }}>
                  <a 
                    href="https://www.linkedin.com/company/wic-colombia" 
                    target="_blank" 
                    rel="noreferrer" 
                    title="LinkedIn WIC Colombia"
                    className="footer-social-icon"
                  >
                    <LinkedinIcon size={18} />
                  </a>
                  <a 
                    href="https://www.instagram.com/wiccolombia/" 
                    target="_blank" 
                    rel="noreferrer" 
                    title="Instagram WIC Colombia"
                    className="footer-social-icon"
                  >
                    <InstagramIcon size={18} />
                  </a>
                  <a 
                    href="https://www.facebook.com/wiccolombia/" 
                    target="_blank" 
                    rel="noreferrer" 
                    title="Facebook WIC Colombia"
                    className="footer-social-icon"
                  >
                    <FacebookIcon size={18} />
                  </a>
                </div>
              </div>

            </div>

            <div style={{ borderTop: '1px solid #1E293B', paddingTop: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', color: '#64748B', fontSize: '0.85rem' }}>
              <div>
                © {new Date().getFullYear()} Women in Compliance Colombia (WIC COL). Todos los derechos reservados.
              </div>
              <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
                <button 
                  onClick={() => setShowTerminosModal(true)} 
                  style={{ background: 'none', border: 'none', color: '#94A3B8', fontSize: '0.85rem', cursor: 'pointer', textDecoration: 'underline' }}
                >
                  Términos y Condiciones
                </button>
                <button 
                  onClick={() => setShowPrivacidadModal(true)} 
                  style={{ background: 'none', border: 'none', color: '#94A3B8', fontSize: '0.85rem', cursor: 'pointer', textDecoration: 'underline' }}
                >
                  Política de Privacidad
                </button>
              </div>
            </div>
          </div>
        </footer>
      )}

      {/* ── MODAL 1: TÉRMINOS Y CONDICIONES ── */}
      {showTerminosModal && (
        <div 
          onClick={() => setShowTerminosModal(false)}
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(10, 17, 40, 0.75)',
            backdropFilter: 'blur(6px)',
            zIndex: 1000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1.5rem'
          }}
        >
          <div 
            onClick={(e) => e.stopPropagation()}
            style={{
              backgroundColor: '#FFFFFF',
              borderRadius: '24px',
              maxWidth: '780px',
              width: '100%',
              maxHeight: '88vh',
              overflowY: 'auto',
              boxShadow: '0 20px 50px rgba(0,0,0,0.3)',
              border: '1.5px solid #e6affc',
              padding: '2.5rem',
              position: 'relative'
            }}
          >
            <button 
              onClick={() => setShowTerminosModal(false)}
              aria-label="Cerrar términos y condiciones"
              style={{
                position: 'absolute',
                top: '1.5rem',
                right: '1.5rem',
                background: '#f4f4f4',
                border: '1px solid #e6affc',
                color: '#1E1B4B',
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer'
              }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1E1B4B" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'block' }}>
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
              <FileText size={28} style={{ color: '#af1daa' }} />
              <h2 style={{ fontSize: '1.8rem', fontFamily: "'Montserrat', sans-serif", color: '#1E1B4B', fontWeight: '800', margin: 0 }}>
                TÉRMINOS Y CONDICIONES
              </h2>
            </div>
            <span style={{ color: '#eb54ff', fontSize: '0.8rem', fontWeight: '700', letterSpacing: '1px', textTransform: 'uppercase', display: 'block', marginBottom: '1.75rem' }}>
              Última actualización: Agosto de 2026
            </span>

            <div style={{ color: '#475569', fontSize: '0.95rem', lineHeight: '1.7', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div>
                <h3 style={{ color: '#1E1B4B', fontSize: '1.1rem', fontWeight: '800', marginBottom: '0.4rem' }}>
                  1. Objeto y Aceptación
                </h3>
                <p>
                  Los presentes Términos y Condiciones regulan el acceso, uso y navegación del sitio web oficial de <strong>WIC Colombia</strong> (en adelante, la "Red"), así como los procesos de postulación, afiliación, participación en eventos, programas de mentoría e iniciativas de networking. Al navegar por este portal o solicitar la incorporación a la comunidad, el usuario o postulante acepta plenamente y sin reservas las disposiciones aquí contenidas.
                </p>
              </div>

              <div>
                <h3 style={{ color: '#1E1B4B', fontSize: '1.1rem', fontWeight: '800', marginBottom: '0.5rem' }}>
                  2. Proceso de Afiliación y Calidad de Asociada
                </h3>
                <ul style={{ paddingLeft: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                  <li>
                    <strong>Postulación y Evaluación:</strong> El ingreso a WIC Colombia está sujeto a un proceso de revisión por parte del Comité Evaluador. La Red se reserva el derecho de admitir o rechazar postulaciones con base en la alineación del perfil profesional con los objetivos institucionales de integridad, ética y gobierno corporativo.
                  </li>
                  <li>
                    <strong>Compromiso Ético:</strong> Toda persona integrada a la Red se compromete a respetar los estatutos, el reglamento interno y el <em>Compromiso de Conducta Leal y Responsable</em>. El incumplimiento de dichos principios podrá dar lugar a la suspensión o retiro de la calidad de miembro.
                  </li>
                  <li>
                    <strong>Membresías y Tarifas:</strong> Los beneficios, derechos de uso de imagen institucional, cuotas de inscripción o membresías anuales aplicables serán informados expresamente en el proceso de incorporación.
                  </li>
                </ul>
              </div>

              <div>
                <h3 style={{ color: '#1E1B4B', fontSize: '1.1rem', fontWeight: '800', marginBottom: '0.4rem' }}>
                  3. Propiedad Intelectual
                </h3>
                <p>
                  Todos los contenidos presentados en este portal web —incluyendo logotipos, marcas, textos, fotografías de eventos, marcas registradas, metodologías de mentoría y material gráfico— son propiedad exclusiva de WIC Colombia o cuentan con las debidas autorizaciones. Queda prohibida la reproducción, distribución o modificación total o parcial de dichos contenidos sin la autorización previa y por escrito de la Red.
                </p>
              </div>

              <div>
                <h3 style={{ color: '#1E1B4B', fontSize: '1.1rem', fontWeight: '800', marginBottom: '0.4rem' }}>
                  4. Uso de la Red y Espacios de Networking
                </h3>
                <p>
                  WIC Colombia es una red profesional orientada a la colaboración, el apoyo mutuo y el crecimiento en temas de Compliance, Riesgos, Auditoría y Gobierno Corporativo. Queda estrictamente prohibido utilizar los canales oficiales, listados de miembros o espacios de networking para fines de prospección comercial no solicitada (spam), difusión de contenido difamatorio o cualquier actividad que contravenga la ética profesional.
                </p>
              </div>

              <div>
                <h3 style={{ color: '#1E1B4B', fontSize: '1.1rem', fontWeight: '800', marginBottom: '0.4rem' }}>
                  5. Exención de Responsabilidad
                </h3>
                <p>
                  Los contenidos, artículos, ponencias e intervenciones académicas publicadas o impartidas en el marco de las actividades de WIC Colombia representan las opiniones de sus autores y tienen un propósito exclusivamente informativo o formativo. No constituyen asesoría jurídica, legal o financiera vinculante para la toma de decisiones corporativas específicas.
                </p>
              </div>

              <div>
                <h3 style={{ color: '#1E1B4B', fontSize: '1.1rem', fontWeight: '800', marginBottom: '0.4rem' }}>
                  6. Modificaciones
                </h3>
                <p>
                  WIC Colombia se reserva la facultad de actualizar, modificar o complementar los presentes Términos y Condiciones en cualquier momento. Las modificaciones entrarán en vigencia desde su publicación en el sitio web.
                </p>
              </div>
            </div>

            <div style={{ marginTop: '2.5rem', textAlign: 'right' }}>
              <button
                onClick={() => setShowTerminosModal(false)}
                style={{
                  backgroundColor: '#af1daa',
                  color: '#FFFFFF',
                  border: 'none',
                  padding: '0.75rem 2rem',
                  borderRadius: '9999px',
                  fontWeight: '800',
                  fontSize: '0.9rem',
                  cursor: 'pointer',
                  boxShadow: '0 4px 14px rgba(175, 29, 170, 0.3)'
                }}
              >
                Entendido y Aceptar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── MODAL 2: POLÍTICA DE PRIVACIDAD ── */}
      {showPrivacidadModal && (
        <div 
          onClick={() => setShowPrivacidadModal(false)}
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(10, 17, 40, 0.75)',
            backdropFilter: 'blur(6px)',
            zIndex: 1000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1.5rem'
          }}
        >
          <div 
            onClick={(e) => e.stopPropagation()}
            style={{
              backgroundColor: '#FFFFFF',
              borderRadius: '24px',
              maxWidth: '780px',
              width: '100%',
              maxHeight: '88vh',
              overflowY: 'auto',
              boxShadow: '0 20px 50px rgba(0,0,0,0.3)',
              border: '1.5px solid #e6affc',
              padding: '2.5rem',
              position: 'relative'
            }}
          >
            <button 
              onClick={() => setShowPrivacidadModal(false)}
              aria-label="Cerrar política de privacidad"
              style={{
                position: 'absolute',
                top: '1.5rem',
                right: '1.5rem',
                background: '#f4f4f4',
                border: '1px solid #e6affc',
                color: '#1E1B4B',
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer'
              }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1E1B4B" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'block' }}>
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
              <ShieldCheck size={28} style={{ color: '#af1daa' }} />
              <h2 style={{ fontSize: '1.8rem', fontFamily: "'Montserrat', sans-serif", color: '#1E1B4B', fontWeight: '800', margin: 0 }}>
                POLÍTICA DE PRIVACIDAD
              </h2>
            </div>
            <span style={{ color: '#eb54ff', fontSize: '0.8rem', fontWeight: '700', letterSpacing: '1px', textTransform: 'uppercase', display: 'block', marginBottom: '1.75rem' }}>
              Última actualización: Agosto de 2026
            </span>

            <div style={{ color: '#475569', fontSize: '0.95rem', lineHeight: '1.7', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <p>
                En <strong>WIC Colombia</strong> respetamos el derecho a la privacidad de las personas y nos encontramos comprometidos con la protección de sus datos personales. Todos los procedimientos y operaciones se rigen en estricto cumplimiento de la <strong>Ley 1581 de 2012</strong> y el <strong>Decreto 1377 de 2013</strong> sobre Protección de Datos Personales. Por ello, ponemos a su disposición la presente Política de Privacidad aplicable al tratamiento de su información.
              </p>

              <div>
                <h3 style={{ color: '#1E1B4B', fontSize: '1.1rem', fontWeight: '800', marginBottom: '0.4rem' }}>
                  1. Recolección y Procesamiento de los Datos Personales
                </h3>
                <p style={{ marginBottom: '0.6rem' }}>
                  Al registrar sus datos en nuestra plataforma web, postularse como socia, afiliarse o participar en nuestros eventos y programas, usted consiente de manera libre, expresa e informada el suministro de sus datos personales (tales como nombres, correo electrónico, teléfonos, perfil profesional y cargos en el sector de Compliance, Ética y Gobierno Corporativo) a WIC Colombia.
                </p>
                <p>
                  Asimismo, usted declara que este consentimiento autoriza el envío de comunicaciones institucionales, académicas y de networking. No obstante, usted siempre podrá revocar su consentimiento o ejercer sus derechos conforme a la sección 5 de esta política.
                </p>
              </div>

              <div>
                <h3 style={{ color: '#1E1B4B', fontSize: '1.1rem', fontWeight: '800', marginBottom: '0.5rem' }}>
                  2. Finalidad del Tratamiento
                </h3>
                <p style={{ marginBottom: '0.6rem' }}>
                  Al proporcionar sus datos, usted autoriza a WIC Colombia para que realice el tratamiento de su información personal con las siguientes finalidades:
                </p>
                <ul style={{ paddingLeft: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <li><strong>i)</strong> Evaluar, gestionar y formalizar los procesos de postulación, afiliación y membresía a la Red.</li>
                  <li><strong>ii)</strong> Enviar información sobre eventos, desayunos ejecutivos, foros, mentorías e iniciativas de la comunidad (como <em>Open to Work</em>).</li>
                  <li><strong>iii)</strong> Administrar nuestra base de datos de asociadas, aliadas y líderes del sector.</li>
                  <li><strong>iv)</strong> Atender consultas, sugerencias, requerimientos y hacer seguimiento a los mismos.</li>
                </ul>
              </div>

              <div>
                <h3 style={{ color: '#1E1B4B', fontSize: '1.1rem', fontWeight: '800', marginBottom: '0.4rem' }}>
                  3. Tratamiento y Transferencia
                </h3>
                <p>
                  El tratamiento de sus datos personales consistirá en la recolección, almacenamiento, uso, actualización o circulación de los mismos dentro de las bases de datos administradas por WIC Colombia. El tratamiento podrá realizarse directamente o a través de terceros aliados o agentes designados, garantizando en todo momento la seguridad, confidencialidad e integridad de la información.
                </p>
              </div>

              <div>
                <h3 style={{ color: '#1E1B4B', fontSize: '1.1rem', fontWeight: '800', marginBottom: '0.4rem' }}>
                  4. Medidas de Seguridad
                </h3>
                <p>
                  WIC Colombia adopta todas las medidas técnicas, humanas y organizacionales razonables para garantizar la seguridad y confidencialidad de sus datos personales, protegiéndolos contra el acceso no autorizado, pérdida, alteración o divulgación indebida.
                </p>
              </div>

              <div>
                <h3 style={{ color: '#1E1B4B', fontSize: '1.1rem', fontWeight: '800', marginBottom: '0.4rem' }}>
                  5. Contacto y Ejercicio de Derechos de Titulares
                </h3>
                <p>
                  Como titular de sus datos personales, usted tiene derecho a conocer, actualizar, rectificar y suprimir su información, así como a revocar la autorización otorgada. Si tuviera consultas, comentarios o desea ejercer sus derechos, por favor escríbanos al siguiente correo electrónico: <strong style={{ color: '#af1daa' }}>informes@wiccolombia.com</strong>
                </p>
              </div>
            </div>

            <div style={{ marginTop: '2.5rem', textAlign: 'right' }}>
              <button
                onClick={() => setShowPrivacidadModal(false)}
                style={{
                  backgroundColor: '#af1daa',
                  color: '#FFFFFF',
                  border: 'none',
                  padding: '0.75rem 2rem',
                  borderRadius: '9999px',
                  fontWeight: '800',
                  fontSize: '0.9rem',
                  cursor: 'pointer',
                  boxShadow: '0 4px 14px rgba(175, 29, 170, 0.3)'
                }}
              >
                Entendido y Aceptar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* NOTIFICACIÓN EMERGENTE INFERIOR IZQUIERDA (INTRANET) */}
      {adminToast && (
        <div
          role="status"
          aria-live="polite"
          className="anim-fade-up"
          style={{
            position: 'fixed',
            bottom: '1.5rem',
            left: '1.5rem',
            zIndex: 9999,
            maxWidth: '420px',
            width: 'calc(100vw - 3rem)',
            backgroundColor: '#0A1128',
            color: '#FFFFFF',
            borderRadius: '14px',
            padding: '1rem 1.15rem',
            display: 'flex',
            alignItems: 'flex-start',
            gap: '0.85rem',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            boxShadow: '0 18px 40px rgba(10, 17, 40, 0.45)',
          }}
        >
          <div
            style={{
              width: '34px',
              height: '34px',
              borderRadius: '10px',
              backgroundColor: adminToast.type === 'success' ? 'rgba(34, 197, 94, 0.16)' : 'rgba(239, 68, 68, 0.16)',
              color: adminToast.type === 'success' ? '#4ADE80' : '#F87171',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            {adminToast.type === 'success' ? <CheckCircle2 size={20} /> : <AlertTriangle size={20} />}
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontWeight: 800, fontSize: '0.9rem', color: '#FFFFFF', lineHeight: 1.3 }}>
              {adminToast.title}
            </div>
            {adminToast.subtitle && (
              <div style={{ fontSize: '0.78rem', color: '#CBD5E1', marginTop: '0.25rem', lineHeight: 1.45 }}>
                {adminToast.subtitle}
              </div>
            )}
          </div>
          <button
            type="button"
            aria-label="Cerrar notificación"
            onClick={() => setAdminToast(null)}
            style={{
              background: 'transparent',
              border: 'none',
              color: '#94A3B8',
              cursor: 'pointer',
              padding: '0.15rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <X size={16} />
          </button>
        </div>
      )}

    </div>
  );
}

export default App;
