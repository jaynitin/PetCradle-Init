'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
} from 'firebase/auth';
import { auth, googleProvider } from '@/lib/firebase';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';

type Role = 'owner' | 'creche';
type Mode = 'signin' | 'signup';

export default function AuthPage() {
  const router = useRouter();
  const [role, setRole] = useState<Role>('owner');
  const [mode, setMode] = useState<Mode>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const redirectPath = role === 'owner' ? '/dashboard/owner' : '/dashboard/creche';

  const handleEmailAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (mode === 'signup' && password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    setLoading(true);
    try {
      if (mode === 'signin') {
        await signInWithEmailAndPassword(auth, email, password);
      } else {
        await createUserWithEmailAndPassword(auth, email, password);
      }
      router.push(redirectPath);
    } catch (err: any) {
      setError(err.message ?? 'Authentication failed.');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = async () => {
    setError('');
    setLoading(true);
    try {
      await signInWithPopup(auth, googleProvider);
      router.push(redirectPath);
    } catch (err: any) {
      setError(err.message ?? 'Google sign-in failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-cream flex items-center justify-center px-4 py-16">
      <div
        className="w-full max-w-md bg-white border-2 border-bark rounded-none"
        style={{ boxShadow: '4px 4px 0 #2C1A0E' }}
      >
        {/* Header */}
        <div className="bg-bark px-8 py-6">
          <h1 className="font-display text-2xl text-cream tracking-tight">
            PetCradle
          </h1>
          <p className="font-body text-sm text-sand mt-1">
            Safe stays for your pets.
          </p>
        </div>

        {/* Role Tabs */}
        <div className="flex border-b-2 border-bark">
          {(['owner', 'creche'] as Role[]).map((r) => (
            <button
              key={r}
              onClick={() => { setRole(r); setError(''); }}
              className={`flex-1 py-3 font-body text-sm font-medium transition-colors relative ${
                role === r
                  ? 'bg-amber text-bark'
                  : 'bg-white text-muted hover:bg-sand'
              }`}
              style={role === r ? { borderBottom: '2px solid #2C1A0E' } : {}}
            >
              {r === 'owner' ? 'Pet Owner' : 'I run a Creche'}
              {role === r && (
                <motion.div
                  layoutId="tab-underline"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-bark"
                />
              )}
            </button>
          ))}
        </div>

        <div className="px-8 py-8">
          {/* Mode Toggle */}
          <div className="flex items-center gap-4 mb-8">
            <button
              onClick={() => { setMode('signin'); setError(''); }}
              className={`font-display text-lg transition-colors ${
                mode === 'signin' ? 'text-bark underline decoration-amber decoration-2 underline-offset-4' : 'text-muted'
              }`}
            >
              Sign In
            </button>
            <span className="text-muted font-body">/</span>
            <button
              onClick={() => { setMode('signup'); setError(''); }}
              className={`font-display text-lg transition-colors ${
                mode === 'signup' ? 'text-bark underline decoration-amber decoration-2 underline-offset-4' : 'text-muted'
              }`}
            >
              Sign Up
            </button>
          </div>

          {/* Google Button */}
          <button
            onClick={handleGoogle}
            disabled={loading}
            className="w-full flex items-center justify-center gap-3 border-2 border-bark bg-white hover:bg-sand text-bark font-body text-sm py-3 px-4 transition-colors mb-6 disabled:opacity-50"
            style={{ boxShadow: '2px 2px 0 #2C1A0E' }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
            Continue with Google
          </button>

          <div className="flex items-center gap-3 mb-6">
            <div className="flex-1 h-px bg-sand" />
            <span className="font-body text-xs text-muted">or</span>
            <div className="flex-1 h-px bg-sand" />
          </div>

          {/* Email Form */}
          <AnimatePresence mode="wait">
            <motion.form
              key={mode}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
              onSubmit={handleEmailAuth}
              className="space-y-4"
            >
              <div>
                <label className="font-body text-xs text-muted uppercase tracking-wider block mb-1">
                  Email
                </label>
                <Input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  required
                />
              </div>
              <div>
                <label className="font-body text-xs text-muted uppercase tracking-wider block mb-1">
                  Password
                </label>
                <Input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                />
              </div>

              {mode === 'signup' && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                >
                  <label className="font-body text-xs text-muted uppercase tracking-wider block mb-1">
                    Confirm Password
                  </label>
                  <Input
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="••••••••"
                    required
                  />
                </motion.div>
              )}

              {error && (
                <p className="font-body text-xs text-terracotta border border-terracotta bg-cream px-3 py-2">
                  {error}
                </p>
              )}

              <Button
                type="submit"
                disabled={loading}
                className="w-full"
              >
                {loading
                  ? 'Please wait...'
                  : mode === 'signin'
                  ? 'Sign In'
                  : 'Create Account'}
              </Button>
            </motion.form>
          </AnimatePresence>

          <p className="font-body text-xs text-muted text-center mt-6">
            {mode === 'signin' ? "Don't have an account? " : 'Already have an account? '}
            <button
              onClick={() => { setMode(mode === 'signin' ? 'signup' : 'signin'); setError(''); }}
              className="text-amber underline"
            >
              {mode === 'signin' ? 'Sign up' : 'Sign in'}
            </button>
          </p>
        </div>
      </div>
    </main>
  );
}
