/**
 * Store de Propiedades 100% Frontend (Puro Frontend con LocalStorage y Eventos Reactivos).
 * Conecta las publicaciones de los usuarios entre:
 * - Página Principal (/): Muestra los inmuebles publicados por el vendedor
 * - Portal del Vendedor (/vendedor): CRUD completo (Ver, Pausar, Editar y Eliminar)
 * - Formulario de Publicación (/publicar): Asocia nuevas propiedades al usuario en sesión
 * - Cabecera Navbar: Detección dinámica de 0 vs >=1 publicaciones por autor
 */

import { readStoredSession, saveStoredSession, emitStoreEvent } from './frontendStore';
import { API_BASE } from './apiConfig';

export interface ManagedProperty {
  id: string;
  title: string;
  zone: string;
  address?: string;
  description?: string;
  type: 'Anticrético' | 'Venta' | 'Alquiler';
  price: string;
  views: number;
  inquiries: number;
  status: 'Activo' | 'En Validación Legal' | 'Pausado' | 'Cerrado';
  folioReal: string;
  assignedAdvisor: string;
  image: string;
  gallery?: string[];
  datePublished: string;
  authorEmail: string;
  authorName?: string;
  category?: string;
  isNegotiable?: boolean;
  latitude?: number | null;
  longitude?: number | null;
  habitaciones?: number;
  banos?: number;
  metros?: number;
  landAreaSqm?: number | null;
  estacionamientos?: number;
  parkingSpots?: number;
  amenidades?: string[];
  amenities?: string[];
  href?: string;
  esNuevo?: boolean;
  publicationPlan?: 'basico' | 'oro' | 'diamante';
  isPaid?: boolean;
  isVerified?: boolean;
}

export const PROPERTIES_STORAGE_KEY = 'inmovax-managed-properties-v3';

// Dos usuarios ficticios del sistema
export const DEMO_USERS = {
  vendedor: {
    name: 'Arq. Gonzalo Benítez',
    email: 'vendedor@inmovax.com',
    role: 'vendedor' as const,
    hasPublishedProperties: true,
    description: 'Tiene 4 propiedades publicadas en la plataforma (Aparece "Mi cuenta")'
  },
  comprador: {
    name: 'Carlos Mendoza',
    email: 'comprador@inmovax.com',
    role: 'comprador' as const,
    hasPublishedProperties: false,
    description: 'Usuario activo con 0 propiedades publicadas (NO aparece "Mi cuenta")'
  }
};

/**
 * Las 4 propiedades oficiales del usuario vendedor ficticio (Arq. Gonzalo Benítez)
 */
/**
 * Lista inicial vacía: el frontend se alimenta 100% de Supabase vía el backend en Bun
 */
export const DEFAULT_INITIAL_PROPERTIES: ManagedProperty[] = [];

/**
 * Validar si dos correos corresponden al mismo autor
 */
export const isMatchingSellerEmail = (emailA?: string, emailB?: string): boolean => {
  if (!emailA || !emailB) return false;
  const a = emailA.toLowerCase().trim();
  const b = emailB.toLowerCase().trim();
  if (a === b) return true;
  const sellerAliases = ['vendedor@inmovax.com', 'gonzalo.benitez@inmovax.com'];
  return sellerAliases.includes(a) && sellerAliases.includes(b);
};

let hasSyncedOnce = false;

const getBackendPropertiesUrl = () => {
  return `/api/properties?status=all`;
};

export const syncPropertiesWithCloudBackend = async () => {
  if (typeof window === 'undefined') return;
  try {
    const res = await fetch(getBackendPropertiesUrl(), { cache: 'no-store' });
    if (res.ok) {
      const json = await res.json();
      if (json.properties && Array.isArray(json.properties) && json.properties.length > 0) {
        saveManagedProperties(json.properties);
        return;
      }
    }
  } catch {
    // Si el backend local no está disponible, intentar consultar Supabase directamente
  }
  await fetchPropertiesDirectFromSupabase();
};

/**
 * Consulta directa a Supabase (PostgreSQL) para producción y entornos sin Bun local
 */
export const fetchPropertiesDirectFromSupabase = async (): Promise<ManagedProperty[]> => {
  if (typeof window === 'undefined') return [];
  try {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    if (!url || !key) return [];

    const { createClient } = await import('@supabase/supabase-js');
    const supabase = createClient(url, key);
    const { data, error } = await supabase
      .from('properties')
      .select('*, property_images(*), profiles:profiles!properties_user_id_fkey(*)')
      .order('created_at', { ascending: false });

    if (!error && Array.isArray(data) && data.length > 0) {
      const typeMap: Record<number, 'Anticrético' | 'Venta' | 'Alquiler'> = {
        1: 'Anticrético',
        2: 'Venta',
        3: 'Alquiler'
      };
      const statusMap: Record<number, 'Activo' | 'En Validación Legal' | 'Pausado' | 'Cerrado'> = {
        1: 'Activo',
        2: 'En Validación Legal',
        3: 'Pausado',
        4: 'Cerrado'
      };

      const mapped: ManagedProperty[] = data.map((dbProp: any) => {
        const coverImg = Array.isArray(dbProp.property_images)
          ? dbProp.property_images.find((img: any) => img.is_cover)?.image_url
          : null;
        const gallery: string[] = Array.isArray(dbProp.property_images)
          ? dbProp.property_images.map((img: any) => img.image_url).filter(Boolean)
          : [];
        const image = coverImg || gallery[0] || dbProp.image || '';
        const pricePrefix = dbProp.currency === 'USD' ? '$us ' : 'Bs. ';
        const price = `${pricePrefix}${Number(dbProp.price_amount).toLocaleString()}`;
        const code = dbProp.code || dbProp.id;

        return {
          id: code,
          title: dbProp.title,
          zone: dbProp.zone,
          address: dbProp.address || dbProp.zone,
          description: dbProp.description || '',
          type: typeMap[dbProp.type_id] || 'Anticrético',
          price,
          views: dbProp.views_count ?? 0,
          inquiries: dbProp.inquiries_count ?? 0,
          status: statusMap[dbProp.status_id] || 'Activo',
          folioReal: dbProp.folio_real || '',
          assignedAdvisor: dbProp.profiles?.full_name || 'Propietario',
          image,
          gallery,
          category: dbProp.category || 'Departamento',
          isNegotiable: dbProp.is_negotiable ?? false,
          latitude: dbProp.latitude !== null && dbProp.latitude !== undefined ? Number(dbProp.latitude) : null,
          longitude: dbProp.longitude !== null && dbProp.longitude !== undefined ? Number(dbProp.longitude) : null,
          habitaciones: dbProp.bedrooms !== null && dbProp.bedrooms !== undefined ? dbProp.bedrooms : undefined,
          banos: dbProp.bathrooms !== null && dbProp.bathrooms !== undefined ? dbProp.bathrooms : undefined,
          metros: dbProp.area_sqm !== null && dbProp.area_sqm !== undefined ? Number(dbProp.area_sqm) : undefined,
          landAreaSqm: dbProp.land_area_sqm !== null && dbProp.land_area_sqm !== undefined ? Number(dbProp.land_area_sqm) : null,
          estacionamientos: dbProp.parking_spots ?? 0,
          parkingSpots: dbProp.parking_spots ?? 0,
          amenidades: Array.isArray(dbProp.amenities) ? dbProp.amenities : [],
          amenities: Array.isArray(dbProp.amenities) ? dbProp.amenities : [],
          href: `/propiedad/${code}`,
          datePublished: dbProp.created_at ? 'Publicado recientemente' : 'Publicado hace 4 días',
          authorEmail: dbProp.profiles?.email || '',
          authorName: dbProp.profiles?.full_name || 'Propietario',
          isVerified: Boolean(dbProp.is_verified)
        };
      });

      if (mapped.length > 0) {
        saveManagedProperties(mapped);
        return mapped;
      }
    }
  } catch (err) {
    console.error('Direct Supabase properties fetch error:', err);
  }
  return [];
};

/**
 * Consultar directamente las propiedades desde el backend en Bun (Supabase)
 */
export const fetchAllPropertiesFromBackend = async (): Promise<ManagedProperty[]> => {
  try {
    const res = await fetch(getBackendPropertiesUrl(), { cache: 'no-store' });
    if (res.ok) {
      const json = await res.json();
      if (json.properties && Array.isArray(json.properties) && json.properties.length > 0) {
        saveManagedProperties(json.properties);
        return json.properties;
      }
    }
  } catch {
    // Si el backend local no está encendido o no responde, intentar directo con Supabase
  }

  const directProps = await fetchPropertiesDirectFromSupabase();
  if (directProps.length > 0) {
    return directProps;
  }

  return getAllManagedProperties();
};

/**
 * Obtener todas las propiedades publicadas activas en la plataforma
 */
export const getAllManagedProperties = (): ManagedProperty[] => {
  if (typeof window === 'undefined') return [];

  // Disparar sincronización en segundo plano con Bun y Supabase
  if (!hasSyncedOnce) {
    hasSyncedOnce = true;
    syncPropertiesWithCloudBackend();
  }

  const raw = window.localStorage.getItem(PROPERTIES_STORAGE_KEY);
  if (!raw) {
    return [];
  }
  try {
    const list = JSON.parse(raw) as ManagedProperty[];
    return list;
  } catch {
    return [];
  }
};

/**
 * Guardar lista de propiedades y notificar reactivamente a toda la app
 */
export const saveManagedProperties = (properties: ManagedProperty[]) => {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(PROPERTIES_STORAGE_KEY, JSON.stringify(properties));
  emitStoreEvent('properties-updated');
};

/**
 * Obtener propiedades filtradas por el correo del autor
 */
export const getPropertiesByAuthor = (authorEmail?: string): ManagedProperty[] => {
  if (!authorEmail) return [];
  const all = getAllManagedProperties();
  return all.filter((p) => isMatchingSellerEmail(p.authorEmail, authorEmail));
};

/**
 * Contar cuántas propiedades tiene publicadas un usuario específico
 */
export const countAuthorProperties = (authorEmail?: string): number => {
  return getPropertiesByAuthor(authorEmail).length;
};
/**
 * Incrementar contador de visualizaciones de un inmueble
 */
export const incrementPropertyViews = (propertyId: string): void => {
  if (typeof window === 'undefined' || !propertyId) return;
  const cleanId = propertyId.toLowerCase().trim();
  const list = getAllManagedProperties();
  const index = list.findIndex(p => p.id.toLowerCase() === cleanId || (p.href && p.href.toLowerCase().includes(cleanId)));
  if (index === -1) return;
  list[index].views = (list[index].views || 0) + 1;
  saveManagedProperties(list);
};

/**
 * Incrementar contador de consultas de un inmueble
 */
export const incrementPropertyInquiries = (propertyId: string): void => {
  if (typeof window === 'undefined' || !propertyId) return;
  const cleanId = propertyId.toLowerCase().trim();
  const list = getAllManagedProperties();
  const index = list.findIndex(p => p.id.toLowerCase() === cleanId || (p.href && p.href.toLowerCase().includes(cleanId)));
  if (index === -1) return;
  list[index].inquiries = (list[index].inquiries || 0) + 1;
  saveManagedProperties(list);
};
/**
 * Verificar si el autor tiene 1 o más propiedades
 */
export const hasAuthorPublishedProperties = (authorEmail?: string): boolean => {
  return countAuthorProperties(authorEmail) > 0;
};

export type NewPropertyInput = {
  id?: string;
  title: string;
  zone: string;
  address?: string;
  description?: string;
  type: ManagedProperty['type'];
  price: string;
  image?: string;
  gallery?: string[];
  folioReal?: string;
  status?: ManagedProperty['status'];
  assignedAdvisor?: string;
  authorEmail?: string;
  authorName?: string;
  category?: string;
  isNegotiable?: boolean;
  latitude?: number | null;
  longitude?: number | null;
  habitaciones?: number;
  banos?: number;
  metros?: number;
  landAreaSqm?: number | null;
  estacionamientos?: number;
  parkingSpots?: number;
  amenidades?: string[];
  amenities?: string[];
};

/**
 * Crear / Publicar una nueva propiedad asociada al usuario actual
 */
export const addManagedProperty = async (data: NewPropertyInput): Promise<ManagedProperty> => {
  const all = getAllManagedProperties();
  const currentSession = readStoredSession();
  const authorEmail = data.authorEmail || currentSession?.email || 'vendedor@inmovax.com';
  const authorName = data.authorName || currentSession?.name || 'Arq. Gonzalo Benítez';

  const propId = data.id || `PROP-${Math.floor(100 + Math.random() * 900)}`;

  const rawType = data.type || 'Anticrético';
  const normalizedType = (rawType.toLowerCase().includes('anticr') || rawType.toLowerCase().includes('anticret'))
    ? 'Anticrético'
    : rawType.toLowerCase().includes('alquiler')
      ? 'Alquiler'
      : 'Venta';

  const newProperty: ManagedProperty = {
    id: propId,
    title: data.title,
    zone: data.zone,
    address: data.address || data.zone,
    description: data.description || '',
    type: normalizedType as ManagedProperty['type'],
    price: data.price,
    views: 1,
    inquiries: 0,
    status: data.status || ((authorEmail?.toLowerCase().trim() === 'vip@inmovax.com' || authorEmail?.toLowerCase().trim() === 'admin@inmovax.com') ? 'Activo' : 'En Validación Legal'),
    folioReal: data.folioReal || `2.01.0.${Math.floor(10 + Math.random() * 89)}.${Math.floor(1000000 + Math.random() * 8999999)}`,
    assignedAdvisor: data.assignedAdvisor || 'Lic. Carlos Vega',
    image: data.image || '',
    gallery: data.gallery || (data.image && data.image.trim() !== '' ? [data.image] : []),
    datePublished: 'Publicado hoy',
    authorEmail,
    authorName,
    category: data.category || 'Departamento',
    isNegotiable: data.isNegotiable ?? false,
    latitude: data.latitude,
    longitude: data.longitude,
    habitaciones: data.habitaciones,
    banos: data.banos,
    metros: data.metros,
    landAreaSqm: data.landAreaSqm,
    estacionamientos: data.estacionamientos ?? data.parkingSpots,
    parkingSpots: data.parkingSpots ?? data.estacionamientos,
    amenidades: data.amenidades || data.amenities || [],
    amenities: data.amenities || data.amenidades || [],
    href: `/propiedad/${propId}`,
    esNuevo: true
  };

  const updated = [newProperty, ...all];
  saveManagedProperties(updated);

  // Sincronizar de forma inmediata y persistente con Supabase PostgreSQL vía Next.js API
  if (typeof window !== 'undefined') {
    try {
      const payload = {
        id: newProperty.id,
        title: newProperty.title,
        description: newProperty.description,
        category: newProperty.category,
        isNegotiable: newProperty.isNegotiable,
        address: newProperty.address,
        zone: newProperty.zone,
        latitude: newProperty.latitude,
        longitude: newProperty.longitude,
        type: normalizedType,
        price: newProperty.price,
        status: newProperty.status,
        folioReal: newProperty.folioReal,
        image: newProperty.image,
        gallery: newProperty.gallery,
        authorEmail: newProperty.authorEmail,
        authorName: newProperty.authorName || 'Vendedor InmoVAX',
        bedrooms: newProperty.habitaciones,
        bathrooms: newProperty.banos,
        areaSqm: newProperty.metros,
        landAreaSqm: newProperty.landAreaSqm,
        parkingSpots: newProperty.parkingSpots,
        amenities: newProperty.amenities
      };

      // 1. Intentar primero con la ruta Next.js nativa /api/properties (100% compatible con Vercel)
      let res = await fetch('/api/properties', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      // 2. Si falla, intentar vía Bun backend local
      if (!res.ok) {
        res = await fetch(`${API_BASE}/properties`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
      }

      if (res.ok) {
        const resData = await res.json().catch(() => null);
        if (resData?.property) {
          const allCurrent = getAllManagedProperties();
          const merged = allCurrent.map(p => p.id === newProperty.id ? { ...p, ...resData.property } : p);
          if (!merged.some(p => p.id === resData.property.id)) {
            merged.unshift(resData.property);
          }
          saveManagedProperties(merged);
          return resData.property;
        }
      } else {
        const errData = await res.json().catch(() => ({}));
        console.error("Error al persistir propiedad en Supabase:", errData);
      }
    } catch (err) {
      console.error("Fetch error on POST property:", err);
    }
  }

  // Actualizar sesión si es el usuario actual para activar "Mi cuenta" / Portal Vendedor
  if (currentSession && isMatchingSellerEmail(currentSession.email, authorEmail)) {
    saveStoredSession({ 
      ...currentSession, 
      hasPublishedProperties: true,
      role: currentSession.role === 'admin' ? 'admin' : 'vendedor'
    });
  }

  return newProperty;
};

/**
 * Eliminar una propiedad por su ID (CRUD - Eliminar publicación)
 */
export const deleteManagedProperty = (propertyId: string): boolean => {
  const all = getAllManagedProperties();
  const target = all.find((p) => p.id === propertyId);
  const updated = all.filter((p) => p.id !== propertyId);
  saveManagedProperties(updated);

  // Si el usuario que borró era el de la sesión actual y ahora tiene 0 propiedades, apagar "Mi cuenta"
  const currentSession = readStoredSession();
  if (currentSession && target && isMatchingSellerEmail(target.authorEmail, currentSession.email)) {
    const remainingForAuthor = updated.filter((p) =>
      isMatchingSellerEmail(p.authorEmail, currentSession.email)
    );
    if (remainingForAuthor.length === 0) {
      saveStoredSession({ ...currentSession, hasPublishedProperties: false });
    }
  }

  // Sincronizar eliminación con el Backend en Bun y Supabase
  if (typeof window !== 'undefined') {
    fetch(`${API_BASE}/properties/${encodeURIComponent(propertyId)}`, {
      method: 'DELETE'
    })
      .then(async (res) => {
        if (res.ok) {
          const fetchRes = await fetch(`${API_BASE}/properties`);
          if (fetchRes.ok) {
            const json = await fetchRes.json();
            if (json.properties) saveManagedProperties(json.properties);
          }
        }
      })
      .catch(() => {});
  }

  emitStoreEvent('properties-updated');
  return true;
};

/**
 * REQ-13: Actualizar una propiedad existente con persistencia inmediata en Supabase PostgreSQL
 */
export const updateManagedProperty = async (updated: ManagedProperty): Promise<boolean> => {
  const all = getAllManagedProperties();
  const next = all.map((p) => (p.id === updated.id ? updated : p));
  saveManagedProperties(next);

  // Sincronizar asíncronamente con el Backend en Bun y Supabase PostgreSQL
  if (typeof window !== 'undefined') {
    try {
      const res = await fetch(`${API_BASE}/properties/${encodeURIComponent(updated.id)}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: updated.title,
          description: updated.description,
          category: updated.category,
          isNegotiable: updated.isNegotiable,
          zone: updated.zone,
          address: updated.address,
          latitude: updated.latitude,
          longitude: updated.longitude,
          type: updated.type,
          price: updated.price,
          status: updated.status,
          bedrooms: updated.habitaciones,
          bathrooms: updated.banos,
          areaSqm: updated.metros,
          landAreaSqm: updated.landAreaSqm,
          parkingSpots: updated.estacionamientos ?? updated.parkingSpots,
          amenities: updated.amenidades ?? updated.amenities,
          image: updated.image,
          gallery: updated.gallery
        })
      });

      if (res.ok) {
        const json = await res.json();
        if (json.property) {
          const fresh = getAllManagedProperties().map(p => p.id === updated.id ? { ...p, ...json.property } : p);
          saveManagedProperties(fresh);
        }
        return true;
      } else {
        const errJson = await res.json().catch(() => ({}));
        console.error('Error al actualizar en backend:', errJson);
        return false;
      }
    } catch (err) {
      console.error('Error de red al actualizar en backend:', err);
      return false;
    }
  }
  return true;
};

/**
 * Pausar o activar una propiedad
 */
export const togglePauseManagedProperty = (propertyId: string): string => {
  const all = getAllManagedProperties();
  let nextStatus = 'Activo';
  const next = all.map((p) => {
    if (p.id === propertyId) {
      if (p.status === 'En Validación Legal') {
        nextStatus = p.status;
        return p;
      }
      nextStatus = p.status === 'Activo' ? 'Pausado' : 'Activo';
      return { ...p, status: nextStatus as ManagedProperty['status'] };
    }
    return p;
  });
  saveManagedProperties(next);

  // Sincronizar cambio de estado con el Backend en Bun y Supabase
  if (typeof window !== 'undefined') {
    fetch(`${API_BASE}/properties/${encodeURIComponent(propertyId)}/toggle-pause`, {
      method: 'PATCH'
    }).catch(() => {});
  }

  return nextStatus;
};

/**
 * Sincronizar y recargar datos directamente desde el backend en Bun
 */
export const resetDemoData = () => {
  if (typeof window === 'undefined') return;
  window.localStorage.removeItem(PROPERTIES_STORAGE_KEY);
  syncPropertiesWithCloudBackend();
  emitStoreEvent('properties-updated');
};
