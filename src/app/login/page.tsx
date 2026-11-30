'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Eye, EyeOff, Loader2, Lock } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { MonogramPn } from '@/components/brand/MonogramPn';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [failedAttempts, setFailedAttempts] = useState(0);
  const [lockedUntil, setLockedUntil] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    if (lockedUntil && Date.now() < lockedUntil) {
      setError('Demasiados intentos. Espera 30 segundos antes de reintentar.');
      return;
    }

    setError('');
    setLoading(true);

    try {
      const supabase = createClient();
      const { error: authError } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password: password.trim(),
      });

      if (authError) {
        const nextAttempts = failedAttempts + 1;
        setFailedAttempts(nextAttempts);
        if (nextAttempts >= 5) {
          setLockedUntil(Date.now() + 30_000);
          setError('Demasiados intentos fallidos. Espera 30 segundos.');
        } else {
          setError('Credenciales incorrectas. Verifica tu correo y contraseña.');
        }
        return;
      }

      setFailedAttempts(0);
      router.push('/dashboard/agenda');
      router.refresh();
    } catch {
      setError('No se pudo iniciar sesión. Intenta nuevamente.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-bg-bone flex items-center justify-center px-4">
      <div className="w-full max-w-md rounded-3xl bg-white border border-slate-ink/10 p-8 sm:p-10 shadow-sm space-y-6">
        <div className="text-center space-y-3">
          <div className="flex justify-center">
            <MonogramPn className="w-16 h-16" />
          </div>
          <h1 className="font-serif text-3xl text-slate-ink">
            Portal Clínico
          </h1>
          <p className="text-xs text-slate-ink/70">
            Dra. Perla Yareli Núñez García · Pediatra
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-slate-ink/75 mb-1.5 ml-2">
              Correo electrónico
            </label>
            <input
              type="email"
              required
              autoComplete="email"
              placeholder="perl.pediatra@gmail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-full bg-bg-bone border border-slate-ink/10 text-sm text-slate-ink focus:outline-none focus:ring-2 focus:ring-primary-pink"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-ink/75 mb-1.5 ml-2">
              Contraseña
            </label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                required
                minLength={6}
                autoComplete="current-password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-4 pr-11 py-3 rounded-full bg-bg-bone border border-slate-ink/10 text-sm text-slate-ink focus:outline-none focus:ring-2 focus:ring-primary-pink"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={
                  showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'
                }
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-ink/55 hover:text-slate-ink transition-colors"
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          {error && <p className="text-xs text-red-700 px-2">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-primary-pink text-slate-ink font-medium text-sm shadow-sm hover:brightness-95 transition disabled:opacity-60"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Ingresando...</span>
              </>
            ) : (
              <>
                <Lock className="w-4 h-4" />
                <span>Iniciar Sesión</span>
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
