import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { resolvePropertyCoordinates } from '@/lib/geoCoordinates';

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://ftebnxosnjyofiakhfap.supabase.co';
const SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZ0ZWJueG9zbmp5b2ZpYWtoZmFwIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc4OTkxMzMyMywiZXhwIjoyMTA1NDg5MzIzfQ.MGIsXPuxSBqA_ZP0KlWqTlEu3jNU_Fiwiu20WvzEY5A';

function getAdminClient() {
  return createClient(SUPABASE_URL, SERVICE_KEY);
}

export async function GET(request: Request) {
  try {
    const supabase = getAdminClient();
    const { searchParams } = new URL(request.url);
    const statusParam = searchParams.get('status');

    let query = supabase
      .from('properties')
      .select('*, property_images(*), profiles:profiles!properties_user_id_fkey(*)')
      .order('created_at', { ascending: false });

    if (statusParam && statusParam !== 'all') {
      const statusMap: Record<string, number> = {
        'Activo': 1,
        'En Validación Legal': 2,
        'Pausado': 3,
        'Cerrado': 4
      };
      if (statusMap[statusParam]) {
        query = query.eq('status_id', statusMap[statusParam]);
      }
    }

    const { data, error } = await query;
    if (error) {
      return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }

    const typeMap: Record<number, 'Anticrético' | 'Venta' | 'Alquiler'> = {
      1: 'Anticrético',
      2: 'Venta',
      3: 'Alquiler'
    };
    const statusReverseMap: Record<number, 'Activo' | 'En Validación Legal' | 'Pausado' | 'Cerrado'> = {
      1: 'Activo',
      2: 'En Validación Legal',
      3: 'Pausado',
      4: 'Cerrado'
    };

    const properties = (data || []).map((dbProp: any) => {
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
        status: statusReverseMap[dbProp.status_id] || 'Activo',
        folioReal: dbProp.folio_real || '',
        assignedAdvisor: dbProp.profiles?.full_name || 'Propietario',
        sellerName: dbProp.profiles?.full_name || 'Propietario InmoVAX',
        sellerPhone: dbProp.profiles?.phone || '+591 76543210',
        sellerEmail: dbProp.profiles?.email || '',
        image,
        gallery,
        category: dbProp.category || 'Departamento',
        isNegotiable: dbProp.is_negotiable ?? false,
        latitude: dbProp.latitude !== null && dbProp.latitude !== undefined ? Number(dbProp.latitude) : null,
        longitude: dbProp.longitude !== null && dbProp.longitude !== undefined ? Number(dbProp.longitude) : null,
        habitaciones: dbProp.bedrooms ?? undefined,
        banos: dbProp.bathrooms ?? undefined,
        metros: dbProp.area_sqm ? Number(dbProp.area_sqm) : undefined,
        landAreaSqm: dbProp.land_area_sqm ? Number(dbProp.land_area_sqm) : null,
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

    return NextResponse.json({ success: true, total: properties.length, properties });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const supabase = getAdminClient();
    const body = await request.json();

    const authorEmail = (body.authorEmail || 'vendedor@inmovax.com').toLowerCase().trim();
    const authorName = body.authorName || 'Propietario InmoVAX';

    // 1. Obtener o crear perfil en Supabase
    let userId: string;
    const { data: existingProfile } = await supabase
      .from('profiles')
      .select('id, role_id')
      .eq('email', authorEmail)
      .maybeSingle();

    if (existingProfile) {
      userId = existingProfile.id;
    } else {
      const newUserId = crypto.randomUUID();
      const { data: createdProfile, error: profileErr } = await supabase
        .from('profiles')
        .insert({
          id: newUserId,
          email: authorEmail,
          full_name: authorName,
          phone: body.phone || '+591 76543210',
          role_id: 3, // Vendedor
          is_verified: true
        })
        .select()
        .single();

      if (profileErr || !createdProfile) {
        // Fallback a un admin existente
        const { data: adminProf } = await supabase.from('profiles').select('id').limit(1).single();
        userId = adminProf?.id || newUserId;
      } else {
        userId = createdProfile.id;
      }
    }

    // 2. Extraer y formatear precio numérico y moneda
    const rawPrice = String(body.price || '50000');
    const currency = rawPrice.toLowerCase().includes('bs') ? 'BOB' : 'USD';
    const cleanDigits = rawPrice.replace(/[^0-9.]/g, '');
    const priceAmount = parseFloat(cleanDigits) || 50000;

    // 3. Resolver tipo de contrato y estado
    const rawType = String(body.type || 'Anticrético').toLowerCase();
    const typeId = rawType.includes('anticr') ? 1 : rawType.includes('alquiler') ? 3 : 2;
    const statusId = 1; // Activo para que se vea inmediatamente

    // 4. Resolver coordenadas precisas de La Paz
    const coords = resolvePropertyCoordinates({
      id: body.id,
      title: body.title,
      zone: body.zone,
      direccion: body.address,
      latitude: body.latitude,
      longitude: body.longitude
    });

    // 5. Generar código de propiedad único
    const code = body.id || `PROP-${Math.floor(100 + Math.random() * 899)}`;
    const folioReal = body.folioReal || `2.01.0.${Math.floor(10 + Math.random() * 89)}.${Math.floor(1000000 + Math.random() * 8999999)}`;

    // 6. Insertar en tabla properties de Supabase
    const { data: newProperty, error: propErr } = await supabase
      .from('properties')
      .insert({
        code,
        user_id: userId,
        title: body.title,
        description: body.description || body.title,
        zone: body.zone || 'Sopocachi, La Paz',
        city: body.city || 'La Paz',
        address: body.address || body.zone || 'La Paz',
        type_id: typeId,
        status_id: statusId,
        price_amount: priceAmount,
        currency,
        folio_real: folioReal,
        bedrooms: Number(body.bedrooms ?? body.habitaciones) || 2,
        bathrooms: Number(body.bathrooms ?? body.banos) || 2,
        area_sqm: Number(body.areaSqm ?? body.metros) || 100,
        land_area_sqm: body.landAreaSqm ? Number(body.landAreaSqm) : null,
        parking_spots: Number(body.parkingSpots ?? body.estacionamientos) || 0,
        amenities: Array.isArray(body.amenities) ? body.amenities : (body.amenidades || []),
        latitude: coords.lat,
        longitude: coords.lng,
        category: body.category || 'Departamento',
        is_negotiable: body.isNegotiable ?? true
      })
      .select()
      .single();

    if (propErr || !newProperty) {
      console.error('Error al insertar propiedad en Supabase:', propErr);
      return NextResponse.json({ success: false, error: propErr?.message }, { status: 500 });
    }

    // 7. Insertar fotografías en property_images
    const imagesToInsert: Array<{ property_id: string; image_url: string; is_cover: boolean }> = [];
    if (body.image) {
      imagesToInsert.push({ property_id: newProperty.id, image_url: body.image, is_cover: true });
    }
    if (Array.isArray(body.gallery)) {
      body.gallery.forEach((url: string) => {
        if (url && url !== body.image) {
          imagesToInsert.push({ property_id: newProperty.id, image_url: url, is_cover: false });
        }
      });
    }

    if (imagesToInsert.length > 0) {
      await supabase.from('property_images').insert(imagesToInsert);
    }

    // 8. Construir respuesta mapeada completa
    const typeLabel = typeId === 1 ? 'Anticrético' : typeId === 2 ? 'Venta' : 'Alquiler';
    const priceFormatted = `${currency === 'USD' ? '$us ' : 'Bs. '}${priceAmount.toLocaleString()}`;

    const mappedResult = {
      id: newProperty.code || newProperty.id,
      title: newProperty.title,
      zone: newProperty.zone,
      address: newProperty.address,
      description: newProperty.description,
      type: typeLabel,
      price: priceFormatted,
      views: 1,
      inquiries: 0,
      status: 'Activo',
      folioReal: newProperty.folio_real,
      assignedAdvisor: authorName,
      image: body.image || '',
      gallery: body.gallery || (body.image ? [body.image] : []),
      datePublished: 'Publicado hoy',
      authorEmail,
      authorName,
      category: newProperty.category,
      isNegotiable: newProperty.is_negotiable,
      latitude: newProperty.latitude,
      longitude: newProperty.longitude,
      habitaciones: newProperty.bedrooms,
      banos: newProperty.bathrooms,
      metros: newProperty.area_sqm,
      landAreaSqm: newProperty.land_area_sqm,
      estacionamientos: newProperty.parking_spots,
      parkingSpots: newProperty.parking_spots,
      amenidades: newProperty.amenities,
      amenities: newProperty.amenities,
      href: `/propiedad/${newProperty.code || newProperty.id}`,
      esNuevo: true,
      isVerified: true
    };

    return NextResponse.json({
      success: true,
      message: 'Propiedad guardada y persistida permanentemente en Supabase',
      property: mappedResult
    }, { status: 201 });
  } catch (err: any) {
    console.error('Fatal error en POST /api/properties:', err);
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
