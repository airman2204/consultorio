'use client';

import React, { useEffect, useState } from 'react';
import { CheckCircle2, ImagePlus, Loader2, PenSquare } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';

interface DbPost {
  id: string;
  title: string;
  slug: string;
  category: string;
  read_time: string;
  created_at: string;
}

export default function DashboardBlogPage() {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Recién Nacido');
  const [readTime, setReadTime] = useState('4 min');
  const [excerpt, setExcerpt] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [content, setContent] = useState('');

  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [posts, setPosts] = useState<DbPost[]>([]);

  async function loadPosts() {
    try {
      const res = await fetch('/api/blog');
      const data = await res.json();
      setPosts(data.posts || []);
    } catch {
      setPosts([]);
    }
  }

  useEffect(() => {
    loadPosts();
  }, []);

  async function handleImageUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError('');

    try {
      const supabase = createClient();
      const fileName = `blog-${Date.now()}-${file.name.replace(/\s+/g, '-')}`;
      const { data, error: upErr } = await supabase.storage
        .from('blog-images')
        .upload(fileName, file, { upsert: true });

      if (upErr) {
        setError(
          'Para subir archivos crea el bucket público "blog-images" en Supabase Storage, o pega una URL de imagen.'
        );
      } else if (data) {
        const { data: pub } = supabase.storage
          .from('blog-images')
          .getPublicUrl(data.path);
        setImageUrl(pub.publicUrl);
      }
    } catch {
      setError('No se pudo subir la imagen.');
    } finally {
      setUploading(false);
    }
  }

  async function handlePublish(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setMessage('');
    setError('');

    try {
      const res = await fetch('/api/blog', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title,
          category,
          readTime,
          excerpt,
          imageUrl,
          content,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'No se pudo publicar el artículo.');
      } else {
        setMessage('Artículo publicado correctamente.');
        setTitle('');
        setExcerpt('');
        setImageUrl('');
        setContent('');
        loadPosts();
      }
    } catch {
      setError('Error de conexión al publicar.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-8">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-ink/60">
          Gestor de Contenido
        </p>
        <h1 className="font-serif text-3xl sm:text-4xl text-slate-ink mt-1">
          Entradas del Blog
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <form
          onSubmit={handlePublish}
          className="lg:col-span-7 rounded-3xl bg-white border border-slate-ink/10 p-6 sm:p-8 shadow-xs space-y-4"
        >
          <h2 className="font-serif text-2xl text-slate-ink">
            Nueva entrada
          </h2>

          <input
            type="text"
            required
            placeholder="Título del artículo"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-4 py-2.5 rounded-full bg-bg-bone border border-slate-ink/10 text-sm focus:outline-none focus:ring-2 focus:ring-primary-pink"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="px-4 py-2.5 rounded-full bg-bg-bone border border-slate-ink/10 text-sm focus:outline-none focus:ring-2 focus:ring-primary-pink"
            >
              <option value="Recién Nacido">Recién Nacido</option>
              <option value="Alimentación">Alimentación</option>
              <option value="Fiebre y Urgencias">Fiebre y Urgencias</option>
              <option value="Vacunas">Vacunas</option>
            </select>

            <input
              type="text"
              placeholder="Tiempo de lectura (ej. 4 min)"
              value={readTime}
              onChange={(e) => setReadTime(e.target.value)}
              className="px-4 py-2.5 rounded-full bg-bg-bone border border-slate-ink/10 text-sm focus:outline-none focus:ring-2 focus:ring-primary-pink"
            />
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-medium text-slate-ink/75 ml-2">
              Imagen de portada (subir archivo o pegar URL)
            </label>
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="text"
                placeholder="https://... o /images/..."
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                className="flex-1 px-4 py-2.5 rounded-full bg-bg-bone border border-slate-ink/10 text-sm focus:outline-none focus:ring-2 focus:ring-primary-pink"
              />
              <label className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-sage-green/50 text-slate-ink text-xs font-medium cursor-pointer hover:bg-sage-green/75 transition">
                {uploading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <ImagePlus className="w-4 h-4" />
                )}
                <span>Subir imagen</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          <textarea
            rows={2}
            required
            placeholder="Resumen corto para la tarjeta del blog..."
            value={excerpt}
            onChange={(e) => setExcerpt(e.target.value)}
            className="w-full px-4 py-3 rounded-2xl bg-bg-bone border border-slate-ink/10 text-sm focus:outline-none focus:ring-2 focus:ring-primary-pink"
          />

          <textarea
            rows={8}
            required
            placeholder="Escribe aquí el contenido completo del artículo..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full px-4 py-3 rounded-2xl bg-bg-bone border border-slate-ink/10 text-sm focus:outline-none focus:ring-2 focus:ring-primary-pink"
          />

          {error && <p className="text-xs text-red-700">{error}</p>}
          {message && (
            <p className="inline-flex items-center gap-1.5 text-xs bg-sage-green/40 px-3 py-1.5 rounded-full">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>{message}</span>
            </p>
          )}

          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary-pink text-slate-ink text-sm font-medium shadow-sm hover:brightness-95 transition disabled:opacity-50"
          >
            {saving ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Publicando...</span>
              </>
            ) : (
              <>
                <PenSquare className="w-4 h-4" />
                <span>Publicar entrada</span>
              </>
            )}
          </button>
        </form>

        <div className="lg:col-span-5 rounded-3xl bg-white border border-slate-ink/10 p-6 shadow-xs space-y-4">
          <h2 className="font-serif text-xl text-slate-ink">
            Entradas publicadas ({posts.length})
          </h2>
          {posts.length === 0 ? (
            <p className="text-xs text-slate-ink/65">
              Aún no hay entradas guardadas en Supabase. Crea la primera desde
              el formulario.
            </p>
          ) : (
            <div className="space-y-3">
              {posts.map((p) => (
                <div
                  key={p.id}
                  className="rounded-2xl bg-bg-bone p-3.5 border border-slate-ink/10"
                >
                  <p className="text-sm font-semibold text-slate-ink">
                    {p.title}
                  </p>
                  <p className="text-[11px] text-slate-ink/65 mt-0.5">
                    {p.category} · {p.read_time}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
