"use client";
import { useState } from 'react';
import { api } from '../../../lib/api';

export default function SignupPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    try {
      const res = await api.post('/api/auth/signup', { email, password, fullName });
      setInfo(res.data.message || 'Check your email for a verification link.');
    } catch (err: any) {
      setError(err?.response?.data?.error || 'Signup failed');
    }
  }

  return (
    <main className="max-w-md mx-auto">
      <div className="card">
        <div className="card-body">
          <h1 className="text-2xl font-semibold mb-4">Create your account</h1>
          <form onSubmit={onSubmit} className="space-y-4">
            <input className="input" placeholder="Full name" value={fullName} onChange={(e) => setFullName(e.target.value)} />
            <input className="input" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
            <input className="input" placeholder="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
            {error && <p className="text-red-600 text-sm">{error}</p>}
            {info && <p className="text-green-700 text-sm">{info}</p>}
            <button className="btn btn-primary w-full" type="submit">Sign up</button>
          </form>
        </div>
      </div>
    </main>
  );
}


