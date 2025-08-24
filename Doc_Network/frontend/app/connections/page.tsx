"use client";
import { useEffect, useState } from 'react';
import { api } from '../../lib/api';

type Connection = { id: number; requesterId: number; addresseeId: number; status: string };

export default function ConnectionsPage() {
  const [connections, setConnections] = useState<Connection[]>([]);
  const [toUserId, setToUserId] = useState<string>('');

  async function load() {
    const token = localStorage.getItem('token');
    if (!token) return;
    const res = await api.get('/api/connections/mine');
    setConnections(res.data.connections);
  }

  useEffect(() => {
    load();
  }, []);

  async function sendRequest() {
    const token = localStorage.getItem('token');
    if (!token || !toUserId) return;
    await api.post('/api/connections/request', { toUserId: Number(toUserId) });
    setToUserId('');
    load();
  }

  return (
    <main className="space-y-6 max-w-2xl">
      <h1 className="text-2xl font-semibold">Connections</h1>
      <div className="card">
        <div className="card-body flex gap-2 items-center">
          <input className="input" placeholder="Doctor User ID" value={toUserId} onChange={(e) => setToUserId(e.target.value)} />
          <button className="btn btn-primary" onClick={sendRequest}>Send Request</button>
        </div>
      </div>
      <div className="space-y-3">
        {connections.map((c) => (
          <div key={c.id} className="card">
            <div className="card-body text-sm flex items-center justify-between">
              <div>Request: {c.requesterId} → {c.addresseeId}</div>
              <div className="font-medium">{c.status}</div>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}


