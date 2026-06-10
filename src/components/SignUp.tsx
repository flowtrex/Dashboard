import React, { useState } from 'react';
import { User, Mail, Lock, Check } from 'lucide-react';
import { supabase } from '../lib/supabaseClient';

interface SignUpProps {
  onSignUp?: (email: string) => void;
  onSwitchToSignIn?: () => void;
}

export default function SignUp({ onSignUp, onSwitchToSignIn }: SignUpProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirm) {
      setError('Passwords do not match');
      return;
    }
    setError(null);
    setLoading(true);
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: { data: { full_name: name } },
      });
      if (error) {
        setError(error.message);
        setLoading(false);
        return;
      }

      onSignUp && onSignUp(email.trim());
    } catch (err: any) {
      setError(err?.message || 'Sign up failed');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = async () => {
    setError(null);
    try {
      const { data, error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: { redirectTo: window.location.origin },
      });
      if (error) setError(error.message);
    } catch (err: any) {
      setError(err?.message || 'Google sign-up failed');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#060606] text-[#e8e7e7] p-6">
      <div className="w-full max-w-md bg-[#0a0a0a]/80 border border-[#121212] rounded-xl p-8">
        <img src="/images/logo.svg" alt="FlowTrex Logo" className="h-20 mx-auto mb-6" />

        <div className="space-y-4">
          <button
            onClick={handleGoogle}
            className="w-full py-3 rounded-md bg-white/95 text-[#060606] font-semibold flex items-center justify-center gap-2"
            type="button"
          >
            Continue with Google
          </button>

          <div className="text-center text-sm text-neutral-500">or</div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-[12px] font-mono text-neutral-400 mb-1">Full name</label>
              <div className="flex items-center gap-2">
                <div className="p-2 bg-[#060606] border border-neutral-800 rounded-md">
                  <User className="h-4 w-4 text-neutral-400" />
                </div>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Jane Doe"
                  className="flex-1 bg-transparent outline-none text-[#e8e7e7] p-3 rounded-md border border-transparent placeholder:text-neutral-500"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-[12px] font-mono text-neutral-400 mb-1">Email</label>
              <div className="flex items-center gap-2">
                <div className="p-2 bg-[#060606] border border-neutral-800 rounded-md">
                  <Mail className="h-4 w-4 text-neutral-400" />
                </div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="flex-1 bg-transparent outline-none text-[#e8e7e7] p-3 rounded-md border border-transparent placeholder:text-neutral-500"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-[12px] font-mono text-neutral-400 mb-1">Password</label>
              <div className="flex items-center gap-2">
                <div className="p-2 bg-[#060606] border border-neutral-800 rounded-md">
                  <Lock className="h-4 w-4 text-neutral-400" />
                </div>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Strong password"
                  className="flex-1 bg-transparent outline-none text-[#e8e7e7] p-3 rounded-md border border-transparent placeholder:text-neutral-500"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-[12px] font-mono text-neutral-400 mb-1">Confirm</label>
              <div className="flex items-center gap-2">
                <div className="p-2 bg-[#060606] border border-neutral-800 rounded-md">
                  <Check className="h-4 w-4 text-neutral-400" />
                </div>
                <input
                  type="password"
                  value={confirm}
                  onChange={(e) => setConfirm(e.target.value)}
                  placeholder="Repeat password"
                  className="flex-1 bg-transparent outline-none text-[#e8e7e7] p-3 rounded-md border border-transparent placeholder:text-neutral-500"
                  required
                />
              </div>
            </div>

            <div>
              <button
                type="submit"
                className="w-full py-3 rounded-md bg-[#e7000b] hover:opacity-95 transition-colors font-semibold flex items-center justify-center gap-2"
                disabled={loading}
              >
                {loading ? 'Creating...' : 'Create account'}
              </button>
            </div>
          </form>

          {error && <div className="mt-3 text-center text-sm text-red-500">{error}</div>}

          <div className="text-center text-[13px] text-neutral-500 mt-5">
            Already have an account?{' '}
            <button
              onClick={onSwitchToSignIn}
              className="text-[#e7000b] font-semibold ml-1"
              type="button"
            >
              Sign in
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
