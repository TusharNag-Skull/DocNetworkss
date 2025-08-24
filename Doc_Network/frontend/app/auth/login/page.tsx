"use client";
import { useState } from 'react';
import { api } from '../../../lib/api';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    try {
      const res = await api.post('/api/auth/login', { email, password });
      localStorage.setItem('token', res.data.token);
      window.location.href = '/feed';
    } catch (err: any) {
      setError(err?.response?.data?.error || 'Login failed');
    }
  }

  return (
    <main className="max-w-md mx-auto">
      <div className="card">
        <div className="card-body">
          <h1 className="text-2xl font-semibold mb-4">Welcome back</h1>
          <form onSubmit={onSubmit} className="space-y-4">
            <input className="input" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
            <input className="input" placeholder="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
            {error && <p className="text-red-600 text-sm">{error}</p>}
            <button className="btn btn-primary w-full" type="submit">Login</button>
          </form>
        </div>
      </div>
    </main>
  );
}


