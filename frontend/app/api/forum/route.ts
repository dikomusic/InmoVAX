import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://ftebnxosnjyofiakhfap.supabase.co';
const SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZ0ZWJueG9zbmp5b2ZpYWtoZmFwIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc4OTkxMzMyMywiZXhwIjoyMTA1NDg5MzIzfQ.MGIsXPuxSBqA_ZP0KlWqTlEu3jNU_Fiwiu20WvzEY5A';

function getAdminClient() {
  return createClient(SUPABASE_URL, SERVICE_KEY);
}

const FORUM_FILE_PATH = 'forum/posts.json';
const BUCKET = 'property-images';

export async function GET() {
  try {
    const supabase = getAdminClient();
    const { data, error } = await supabase.storage.from(BUCKET).download(FORUM_FILE_PATH);

    if (error || !data) {
      return NextResponse.json({ success: true, posts: [] });
    }

    const text = await data.text();
    const posts = JSON.parse(text);
    return NextResponse.json({ success: true, posts });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const supabase = getAdminClient();
    const body = await request.json();
    const action = body.action;

    // 1. Descargar posts actuales de Supabase Storage
    let currentPosts: any[] = [];
    const { data: fileData } = await supabase.storage.from(BUCKET).download(FORUM_FILE_PATH);
    if (fileData) {
      try {
        const text = await fileData.text();
        currentPosts = JSON.parse(text);
      } catch {}
    }

    if (!Array.isArray(currentPosts)) {
      currentPosts = [];
    }

    // 2. Ejecutar acción
    if (action === 'create_post') {
      const newPost = {
        id: `post-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
        title: body.title,
        content: body.content,
        category: body.category || 'Anticréticos',
        authorName: body.authorName || 'Usuario InmoVAX',
        authorEmail: body.authorEmail || '',
        date: 'Publicado hoy',
        upvotes: 0,
        comments: [],
        isResolved: false
      };
      currentPosts = [newPost, ...currentPosts];
    } else if (action === 'add_comment') {
      const postId = body.postId;
      const commentText = body.text;
      const authorName = body.authorName || 'Usuario InmoVAX';
      const authorRole = body.authorRole || undefined;

      currentPosts = currentPosts.map((p) => {
        if (p.id === postId) {
          const newComment = {
            id: `c-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
            authorName,
            authorRole,
            text: commentText,
            date: 'Hace unos momentos'
          };
          return {
            ...p,
            comments: [...(p.comments || []), newComment]
          };
        }
        return p;
      });
    } else if (action === 'upvote') {
      const postId = body.postId;
      currentPosts = currentPosts.map((p) => {
        if (p.id === postId) {
          return { ...p, upvotes: (p.upvotes || 0) + 1 };
        }
        return p;
      });
    } else if (action === 'delete_post') {
      const postId = body.postId;
      currentPosts = currentPosts.filter((p) => p.id !== postId);
    }

    // 3. Guardar array actualizado de forma atómica en Supabase Storage
    const uploadRes = await supabase.storage.from(BUCKET).upload(
      FORUM_FILE_PATH,
      JSON.stringify(currentPosts, null, 2),
      {
        contentType: 'application/json',
        upsert: true
      }
    );

    if (uploadRes.error) {
      console.error('Error guardando foro en Supabase Storage:', uploadRes.error);
      return NextResponse.json({ success: false, error: uploadRes.error.message }, { status: 500 });
    }

    return NextResponse.json({
      success: true,
      message: 'Foro sincronizado y persistido permanentemente en la nube',
      posts: currentPosts
    });
  } catch (err: any) {
    console.error('Error en POST /api/forum:', err);
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
