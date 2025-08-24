"use client";
import { useEffect, useState } from 'react';
import { api } from '../../../lib/api';

export default function VerifyPage() {
  const [status, setStatus] = useState<'verifying' | 'success' | 'error'>('verifying');
  const [message, setMessage] = useState('Verifying...');

  useEffect(() => {
    const url = new URL(window.location.href);
    const token = url.searchParams.get('token');
    if (!token) {
      setStatus('error');
      setMessage('Missing token.');
      return;
    }
    (async () => {
      try {
        const res = await api.get('/api/auth/verify', { params: { token } });
        setStatus('success');
        setMessage(res.data.message || 'Email verified. You can now log in.');
      } catch (err: any) {
        setStatus('error');
        setMessage(err?.response?.data?.error || 'Verification failed.');
      }
    })();
  }, []);

  return (
    <main className="max-w-md mx-auto">
      <div className="card">
        <div className="card-body space-y-3">
          <h1 className="text-2xl font-semibold">Email verification</h1>
          <p className={status === 'error' ? 'text-red-600' : 'text-green-700'}>{message}</p>
          {status === 'success' && <a className="btn btn-primary" href="/auth/login">Go to login</a>}
        </div>
      </div>
    </main>
  );
}


