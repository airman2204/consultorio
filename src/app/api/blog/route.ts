import { NextResponse } from 'next/server';
import { createAdminClient } from '@/lib/supabase/admin';

export async function GET() {
  if (
    !process.env.NEXT_PUBLIC_SUPABASE_URL ||
    !process.env.SUPABASE_SERVICE_ROLE_KEY
  ) {
    return NextResponse.json({ posts: [] });
  }

  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from('blog_posts')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    return NextResponse.json({ posts: [], error: error.message });
  }

  return NextResponse.json({ posts: data || [] });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      title,
      slug,
      category,
      readTime,
      excerpt,
      imageUrl,
      content,
    } = body as {
      title?: string;
      slug?: string;
      category?: string;
      readTime?: string;
      excerpt?: string;
      imageUrl?: string;
      content?: string;
    };

    if (!title?.trim() || !excerpt?.trim() || !content?.trim()) {
      return NextResponse.json(
        { error: 'Título, resumen y contenido son obligatorios.' },
        { status: 400 }
      );
    }

    const finalSlug =
      slug?.trim() ||
      title
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '');

    if (
      process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.SUPABASE_SERVICE_ROLE_KEY
    ) {
      const supabase = createAdminClient();
      const { data, error } = await supabase
        .from('blog_posts')
        .insert({
          title: title.trim(),
          slug: finalSlug,
          category: category || 'Recién Nacido',
          read_time: readTime || '4 min',
          excerpt: excerpt.trim(),
          image_url: imageUrl?.trim() || '/images/blog-recien-nacido.jpg',
          content: content.trim(),
          published: true,
        })
        .select()
        .single();

      if (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
      }

      return NextResponse.json({ ok: true, post: data });
    }

    return NextResponse.json({ ok: true, slug: finalSlug });
  } catch {
    return NextResponse.json(
      { error: 'Solicitud inválida.' },
      { status: 400 }
    );
  }
}
