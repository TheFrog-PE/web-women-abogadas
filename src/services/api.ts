/**
 * Cliente de Conexión a la API REST de WIC Colombia (HostGator Backend)
 * Archivo: src/services/api.ts
 *
 * Principio Fundamental: PERSISTENCIA REAL EN MYSQL + SEGURIDAD BEARER TOKEN + OPTIMIZACIÓN WEB.
 */

import { MEMBERS_DATA, type Member } from '../membersData';

export const API_BASE_URL =
  (import.meta.env.VITE_API_BASE_URL as string) ||
  'https://api.wiccolombia.com';

const FETCH_TIMEOUT_MS = 6000;
const ADMIN_TOKEN_KEY = 'wic_admin_token';
const ADMIN_SESSION_KEY = 'wic_admin_session';
const ADMIN_USER_KEY = 'wic_admin_user';

// ─────────────────────────────────────────────────────────────────────────────
// GESTIÓN SEGURA DEL TOKEN DE SESIÓN ADMINISTRATIVA
// ─────────────────────────────────────────────────────────────────────────────

export function getAdminToken(): string | null {
  if (typeof window === 'undefined') return null;
  return (
    localStorage.getItem(ADMIN_TOKEN_KEY) ||
    sessionStorage.getItem(ADMIN_TOKEN_KEY) ||
    null
  );
}

export function hasValidAdminSession(): boolean {
  return Boolean(getAdminToken());
}

export function getStoredAdminUser(): string {
  if (typeof window === 'undefined') return 'Comité Directivo WIC Colombia';
  return (
    localStorage.getItem(ADMIN_USER_KEY) ||
    sessionStorage.getItem(ADMIN_USER_KEY) ||
    'Comité Directivo WIC Colombia'
  );
}

export function saveAdminSession(token: string, userName: string, remember: boolean): void {
  if (typeof window === 'undefined') return;
  clearAdminSession();
  const storage = remember ? localStorage : sessionStorage;
  storage.setItem(ADMIN_TOKEN_KEY, token);
  storage.setItem(ADMIN_SESSION_KEY, 'true');
  storage.setItem(ADMIN_USER_KEY, userName);
}

export function clearAdminSession(): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(ADMIN_TOKEN_KEY);
  localStorage.removeItem(ADMIN_SESSION_KEY);
  localStorage.removeItem(ADMIN_USER_KEY);
  sessionStorage.removeItem(ADMIN_TOKEN_KEY);
  sessionStorage.removeItem(ADMIN_SESSION_KEY);
  sessionStorage.removeItem(ADMIN_USER_KEY);
}

function getAdminAuthHeaders(): Record<string, string> {
  const token = getAdminToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
}

function notifyUnauthorizedIfNeeded(res: Response): void {
  if (res.status === 401 && typeof window !== 'undefined') {
    clearAdminSession();
    window.dispatchEvent(new CustomEvent('wic-admin-unauthorized'));
  }
}

async function fetchWithTimeout(url: string, options: RequestInit = {}, timeout = FETCH_TIMEOUT_MS): Promise<Response> {
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), timeout);
  try {
    const response = await fetch(url, {
      cache: 'no-store',
      ...options,
      signal: controller.signal,
      headers: {
        Accept: 'application/json',
        ...(options.headers || {}),
      },
    });
    clearTimeout(id);
    return response;
  } catch (error) {
    clearTimeout(id);
    throw error;
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// 1. OPTIMIZADOR AUTOMÁTICO DE IMÁGENES PARA LA WEB (WebP / Compresión Inteligente)
// ─────────────────────────────────────────────────────────────────────────────

export interface OptimizeOptions {
  maxWidth?: number;
  maxHeight?: number;
  quality?: number;
}

export async function optimizeImageForWeb(
  file: File,
  options: OptimizeOptions = {}
): Promise<{ base64: string; width: number; height: number; originalSize: number; optimizedSize: number }> {
  const { maxWidth = 1200, maxHeight = 1200, quality = 0.82 } = options;

  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('No se pudo leer el archivo de imagen'));
    reader.onload = (e) => {
      const img = new Image();
      img.onerror = () => reject(new Error('No se pudo decodificar la imagen'));
      img.onload = () => {
        let width = img.width;
        let height = img.height;

        if (width > maxWidth || height > maxHeight) {
          const ratio = Math.min(maxWidth / width, maxHeight / height);
          width = Math.round(width * ratio);
          height = Math.round(height * ratio);
        }

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext('2d');
        if (!ctx) {
          return reject(new Error('Canvas 2D no disponible'));
        }

        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(img, 0, 0, width, height);

        let base64 = canvas.toDataURL('image/webp', quality);
        if (!base64.startsWith('data:image/webp')) {
          base64 = canvas.toDataURL('image/jpeg', quality);
        }

        const optimizedSize = Math.round((base64.length * 3) / 4);

        resolve({
          base64,
          width,
          height,
          originalSize: file.size,
          optimizedSize,
        });
      };
      img.src = e.target?.result as string;
    };
    reader.readAsDataURL(file);
  });
}

export async function uploadImageToServer(
  fileOrBase64: File | string,
  folder: 'socias' | 'articulos' | 'eventos' = 'articulos'
): Promise<string> {
  let base64ToSend = '';

  if (typeof fileOrBase64 === 'string') {
    base64ToSend = fileOrBase64;
  } else {
    const opt = await optimizeImageForWeb(fileOrBase64, {
      maxWidth: folder === 'socias' ? 800 : 1300,
      maxHeight: folder === 'socias' ? 800 : 1300,
      quality: 0.82,
    });
    base64ToSend = opt.base64;
  }

  const res = await fetchWithTimeout(
    `${API_BASE_URL}/upload`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...getAdminAuthHeaders(),
      },
      body: JSON.stringify({ image: base64ToSend, folder }),
    },
    12000
  );

  notifyUnauthorizedIfNeeded(res);
  const body = await res.json();
  if (!res.ok || !body.success) {
    throw new Error(body?.error?.message || 'Error al subir la imagen al servidor');
  }

  return body.data.url as string;
}

// ─────────────────────────────────────────────────────────────────────────────
// 2. DIRECTORIO DE SOCIAS (Lectura y Persistencia en MySQL)
// ─────────────────────────────────────────────────────────────────────────────

export async function getSocias(): Promise<Member[]> {
  try {
    const res = await fetchWithTimeout(`${API_BASE_URL}/socias?_t=${Date.now()}`, { method: 'GET' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const body = await res.json();
    if (body.success && Array.isArray(body.data) && body.data.length > 0) {
      return body.data as Member[];
    }
    return MEMBERS_DATA;
  } catch {
    return MEMBERS_DATA;
  }
}

export async function saveSocia(
  sociaData: Partial<Member> & { id?: string; db_id?: number; slug?: string },
  options?: { isNew?: boolean }
): Promise<Member> {
  const isSyntheticId = !sociaData.id || sociaData.id.startsWith('new-') || sociaData.id.startsWith('mem-');
  const isUpdate = options?.isNew
    ? false
    : Boolean(sociaData.db_id || (!isSyntheticId && sociaData.id));
  const targetId = sociaData.db_id ? String(sociaData.db_id) : (sociaData.slug || sociaData.id || '');
  const url = isUpdate ? `${API_BASE_URL}/socias/${encodeURIComponent(targetId)}` : `${API_BASE_URL}/socias`;
  const method = isUpdate ? 'PUT' : 'POST';

  const payload = isUpdate
    ? sociaData
    : { ...sociaData, id: undefined, slug: sociaData.slug && !sociaData.slug.startsWith('mem-') ? sociaData.slug : undefined };

  const res = await fetchWithTimeout(
    url,
    {
      method,
      headers: {
        'Content-Type': 'application/json',
        ...getAdminAuthHeaders(),
      },
      body: JSON.stringify(payload),
    },
    12000
  );

  notifyUnauthorizedIfNeeded(res);
  const body = await res.json();
  if (!res.ok || !body.success) {
    throw new Error(body?.error?.message || 'Error al guardar el miembro en la base de datos');
  }

  return body.data as Member;
}

export async function deleteSocia(idOrSlug: string | number): Promise<void> {
  const res = await fetchWithTimeout(`${API_BASE_URL}/socias/${encodeURIComponent(String(idOrSlug))}`, {
    method: 'DELETE',
    headers: getAdminAuthHeaders(),
  });
  notifyUnauthorizedIfNeeded(res);
  const body = await res.json();
  if (!res.ok || !body.success) {
    throw new Error(body?.error?.message || 'Error al eliminar el miembro de la base de datos');
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// 3. ARTÍCULOS DE BLOG (Lectura y Persistencia en MySQL)
// ─────────────────────────────────────────────────────────────────────────────

function normalizeArticleFromApi(a: any): any {
  const rawDate = a.date || '';
  const safeDate = rawDate === '15 de Diciembre, 2026' ? '30 de Noviembre, 2026' : rawDate;
  return {
    ...a,
    date: safeDate,
    role: a.role || a.authorRole || 'Comité Técnico',
    summary: a.summary || a.snippet || '',
    content: a.content || a.intro || '',
    paragraph2: a.paragraph2 || a.bodyParagraph2 || '',
    card1Title: a.card1Title || a.card1 || '',
    card2Title: a.card2Title || a.card2 || '',
    paragraph3: a.paragraph3 || a.bodyParagraph3 || '',
  };
}

export async function getArticulos(includeAll = false): Promise<any[]> {
  try {
    const canRequestAll = includeAll && Boolean(getAdminToken());
    const sep = canRequestAll ? `?all=1&_t=${Date.now()}` : `?_t=${Date.now()}`;
    const url = `${API_BASE_URL}/articulos${sep}`;
    const res = await fetchWithTimeout(url, {
      method: 'GET',
      headers: canRequestAll ? getAdminAuthHeaders() : {},
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const body = await res.json();
    if (body.success && Array.isArray(body.data)) {
      return body.data.map(normalizeArticleFromApi);
    }
    return [];
  } catch {
    return [];
  }
}

export async function saveArticulo(articleData: any, options?: { isNew?: boolean }): Promise<any> {
  const rawId = String(articleData.id || '');
  const isSyntheticId = !rawId || rawId.startsWith('new-') || rawId.startsWith('draft-') || rawId.startsWith('art-1');
  const isUpdate = options?.isNew
    ? false
    : Boolean(articleData.db_id || (!isSyntheticId && rawId));
  const targetId = articleData.db_id ? String(articleData.db_id) : (articleData.slug || rawId);
  const url = isUpdate ? `${API_BASE_URL}/articulos/${encodeURIComponent(targetId)}` : `${API_BASE_URL}/articulos`;
  const method = isUpdate ? 'PUT' : 'POST';

  const payload = {
    ...articleData,
    slug: isUpdate ? articleData.slug : undefined,
    authorRole: articleData.role || articleData.authorRole,
    snippet: articleData.summary || articleData.snippet,
    intro: articleData.content || articleData.intro,
    bodyParagraph2: articleData.paragraph2 || articleData.bodyParagraph2,
    card1: articleData.card1Title || articleData.card1,
    card2: articleData.card2Title || articleData.card2,
    bodyParagraph3: articleData.paragraph3 || articleData.bodyParagraph3,
  };

  const res = await fetchWithTimeout(
    url,
    {
      method,
      headers: {
        'Content-Type': 'application/json',
        ...getAdminAuthHeaders(),
      },
      body: JSON.stringify(payload),
    },
    12000
  );

  notifyUnauthorizedIfNeeded(res);
  const body = await res.json();
  if (!res.ok || !body.success) {
    throw new Error(body?.error?.message || 'Error al guardar el artículo en la base de datos');
  }

  return body.data;
}

export async function deleteArticulo(idOrSlug: string | number): Promise<void> {
  const res = await fetchWithTimeout(`${API_BASE_URL}/articulos/${encodeURIComponent(String(idOrSlug))}`, {
    method: 'DELETE',
    headers: getAdminAuthHeaders(),
  });
  notifyUnauthorizedIfNeeded(res);
  const body = await res.json();
  if (!res.ok || !body.success) {
    throw new Error(body?.error?.message || 'Error al eliminar el artículo de la base de datos');
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// 4. SOLICITUDES DE ADMISIÓN, OPEN TO WORK Y PROPUESTAS DE ARTÍCULOS
// ─────────────────────────────────────────────────────────────────────────────

export type SolicitudEstado = 'pendiente' | 'en_revision' | 'aprobada' | 'rechazada';

export interface SolicitudPayload {
  tipo_solicitud: 'afiliacion' | 'opentowork' | 'articulo' | 'contacto';
  nombre_completo: string;
  email: string;
  telefono?: string;
  empresa?: string;
  cargo_actual?: string;
  experiencia_anos?: string;
  plan_interes?: string;
  linkedin_url?: string;
  motivo_postulacion?: string;
  cv_url?: string;
}

export interface SolicitudItem {
  id: number;
  tipo_solicitud: 'afiliacion' | 'opentowork' | 'articulo';
  nombre_completo: string;
  email: string;
  telefono: string;
  cargo_actual: string;
  empresa: string;
  experiencia_anos: string;
  plan_interes: string;
  linkedin_url: string;
  motivo_postulacion: string;
  cv_url: string;
  estado: SolicitudEstado;
  notas_admin: string;
  created_at: string | null;
  updated_at: string | null;
}

const FORMSUBMIT_EMAIL = 'informes@wiccolombia.com';

async function sendFormSubmitNotification(payload: SolicitudPayload): Promise<boolean> {
  const tipoLabels: Record<SolicitudPayload['tipo_solicitud'], string> = {
    afiliacion: 'Postulación de Afiliación WIC',
    opentowork: 'Solicitud Open to Work',
    articulo: 'Propuesta Editorial / Artículo',
    contacto: 'Consulta Institucional',
  };

  const tipoLabel = tipoLabels[payload.tipo_solicitud] || 'Solicitud Web';
  const cleanName = (payload.nombre_completo || '').trim();
  const cleanEmail = (payload.email || '').trim();

  // Payload estructurado siguiendo buenas prácticas anti-spam:
  // - Asunto sobrio sin mayúsculas excesivas ni signos de exclamación
  // - _replyto apuntando al correo real del remitente para responder directo desde Google Workspace
  // - _template: 'table' para formato limpio y legible
  // - _honey como trampa invisible contra bots
  const emailBody: Record<string, string> = {
    _subject: `${tipoLabel} - ${cleanName} | WIC Colombia`,
    _replyto: cleanEmail,
    _template: 'table',
    _captcha: 'false',
    _honey: '',
    'Tipo de solicitud': tipoLabel,
    'Nombre completo': cleanName,
    'Correo electrónico': cleanEmail,
  };

  if (payload.telefono?.trim()) emailBody['Teléfono / WhatsApp'] = payload.telefono.trim();
  if (payload.empresa?.trim()) emailBody['Empresa / Firma'] = payload.empresa.trim();
  if (payload.cargo_actual?.trim()) emailBody['Especialidad / Cargo'] = payload.cargo_actual.trim();
  if (payload.experiencia_anos?.trim()) emailBody['Experiencia en Compliance'] = payload.experiencia_anos.trim();
  if (payload.plan_interes?.trim()) emailBody['Plan de interés'] = payload.plan_interes.trim();
  if (payload.linkedin_url?.trim()) emailBody['Perfil LinkedIn'] = payload.linkedin_url.trim();
  if (payload.motivo_postulacion?.trim()) emailBody['Mensaje / Detalle'] = payload.motivo_postulacion.trim();
  emailBody['Origen'] = typeof window !== 'undefined' ? window.location.href : 'https://wiccolombia.com';

  try {
    const res = await fetchWithTimeout(
      `https://formsubmit.co/ajax/${encodeURIComponent(FORMSUBMIT_EMAIL)}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(emailBody),
      },
      10000
    );
    if (!res.ok) return false;
    const data = await res.json().catch(() => null);
    return Boolean(data && (data.success === 'true' || data.success === true));
  } catch {
    return false;
  }
}

export async function submitSolicitud(payload: SolicitudPayload): Promise<{ success: boolean; message: string }> {
  // Ejecutamos en paralelo: persistencia en MySQL + notificación directa a informes@wiccolombia.com
  const dbPromise = (async () => {
    const res = await fetchWithTimeout(
      `${API_BASE_URL}/solicitudes`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      },
      10000
    );
    const body = await res.json();
    if (res.ok && body.success) {
      return {
        ok: true,
        message: body.data?.message || body.message || 'Solicitud enviada exitosamente.',
      };
    }
    return {
      ok: false,
      message: body?.error?.message || 'No se pudo procesar tu solicitud. Revisa los datos e inténtalo de nuevo.',
    };
  })();

  const mailPromise = sendFormSubmitNotification(payload);

  const [dbResult, mailResult] = await Promise.allSettled([dbPromise, mailPromise]);

  const dbOk = dbResult.status === 'fulfilled' && dbResult.value.ok;
  const mailOk = mailResult.status === 'fulfilled' && mailResult.value === true;

  if (dbOk || mailOk) {
    const okMsg =
      dbResult.status === 'fulfilled' && dbResult.value.ok
        ? dbResult.value.message
        : 'Tu solicitud ha sido enviada correctamente a WIC Colombia.';
    return { success: true, message: okMsg };
  }

  const errMsg =
    dbResult.status === 'fulfilled' && !dbResult.value.ok
      ? dbResult.value.message
      : 'No pudimos conectar con el servidor. Verifica tu conexión a internet e inténtalo nuevamente.';

  return { success: false, message: errMsg };
}

export async function getSolicitudes(): Promise<{ items: SolicitudItem[]; backendNeedsUpdate?: boolean }> {
  try {
    const res = await fetchWithTimeout(`${API_BASE_URL}/solicitudes?_t=${Date.now()}`, {
      method: 'GET',
      headers: getAdminAuthHeaders(),
    });
    if (res.status === 405) {
      return { items: [], backendNeedsUpdate: true };
    }
    notifyUnauthorizedIfNeeded(res);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const body = await res.json();
    if (body.success && Array.isArray(body.data)) {
      return { items: body.data as SolicitudItem[] };
    }
    return { items: [] };
  } catch {
    return { items: [] };
  }
}

export async function updateSolicitudEstado(
  id: number,
  estado: SolicitudEstado,
  notas_admin?: string
): Promise<void> {
  const res = await fetchWithTimeout(`${API_BASE_URL}/solicitudes/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      ...getAdminAuthHeaders(),
    },
    body: JSON.stringify({ estado, ...(notas_admin !== undefined ? { notas_admin } : {}) }),
  });
  notifyUnauthorizedIfNeeded(res);
  const body = await res.json();
  if (!res.ok || !body.success) {
    throw new Error(body?.error?.message || 'Error al actualizar el estado de la solicitud');
  }
}

export async function deleteSolicitud(id: number): Promise<void> {
  const res = await fetchWithTimeout(`${API_BASE_URL}/solicitudes/${id}`, {
    method: 'DELETE',
    headers: getAdminAuthHeaders(),
  });
  notifyUnauthorizedIfNeeded(res);
  const body = await res.json();
  if (!res.ok || !body.success) {
    throw new Error(body?.error?.message || 'Error al eliminar la solicitud');
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// 5. AUTENTICACIÓN ADMINISTRATIVA CON LA BASE DE DATOS
// ─────────────────────────────────────────────────────────────────────────────

export async function loginAdminApi(
  email: string,
  password: string
): Promise<{ success: boolean; user?: any; token?: string; error?: string }> {
  try {
    const res = await fetchWithTimeout(
      `${API_BASE_URL}/auth/login`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      },
      7000
    );

    const body = await res.json();
    if (res.ok && body.success && body.data?.token) {
      return {
        success: true,
        user: body.data.user,
        token: body.data.token as string,
      };
    }
    return {
      success: false,
      error: body?.error?.message || 'Credenciales incorrectas.',
    };
  } catch (err) {
    return {
      success: false,
      error: err instanceof Error ? err.message : 'Error al conectar con el servidor de autenticación',
    };
  }
}

export async function logoutAdminApi(): Promise<void> {
  try {
    if (getAdminToken()) {
      await fetchWithTimeout(`${API_BASE_URL}/auth/logout`, {
        method: 'POST',
        headers: getAdminAuthHeaders(),
      });
    }
  } catch {
    // Limpiar sesión local aunque falle la red
  } finally {
    clearAdminSession();
  }
}
