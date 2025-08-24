"use client";
"use client";
import { useEffect, useState } from 'react';
import { api } from '../../lib/api';

type Profile = {
  fullName?: string;
  specialization?: string;
  location?: string;
  yearsOfExperience?: number;
  hospitalOrClinic?: string;
  education?: string;
  verificationStatus: 'pending' | 'approved' | 'rejected';
  gender?: 'Female' | 'Male' | 'Non-binary' | 'Prefer not to say';
  dateOfBirth?: string;
  country?: string;
  stateProvince?: string;
  city?: string;
  phone?: string;
  languages?: string;
  bio?: string;
};

export default function ProfilePage() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [status, setStatus] = useState<'loading' | 'unauth' | 'ready' | 'error'>('loading');

  useEffect(() => {
    const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
    if (!token) {
      setStatus('unauth');
      return;
    }
    (async () => {
      try {
        const res = await api.get('/api/profile/me');
        setProfile(res.data.profile);
        setStatus('ready');
      } catch (err: any) {
        if (err?.response?.status === 401) setStatus('unauth'); else setStatus('error');
      }
    })();
  }, []);

  async function saveProfile(e: React.FormEvent) {
    e.preventDefault();
    const token = localStorage.getItem('token');
    if (!token || !profile) {
      setMessage({ type: 'error', text: 'You are not logged in.' });
      return;
    }
    try {
      setSaving(true);
      setMessage(null);
      const payload = { ...profile };
      if (typeof payload.yearsOfExperience === 'string') {
        payload.yearsOfExperience = Number(payload.yearsOfExperience as any);
      }
      const res = await api.put('/api/profile/me', payload);
      setProfile(res.data.profile);
      setMessage({ type: 'success', text: 'Profile saved.' });
    } catch (err: any) {
      const text = err?.response?.data?.error || err?.response?.data?.errors?.[0]?.msg || 'Save failed';
      setMessage({ type: 'error', text });
    } finally {
      setSaving(false);
    }
  }

  if (status === 'loading') return <main className="p-6">Loading...</main>;
  if (status === 'unauth')
    return (
      <main className="p-6">
        <div className="card max-w-md">
          <div className="card-body">
            <h2 className="text-xl font-semibold mb-2">Please log in</h2>
            <p className="text-gray-600 mb-4">You need to be signed in to view and edit your profile.</p>
            <div className="flex gap-2">
              <a className="btn btn-primary" href="/auth/login">Login</a>
              <a className="btn btn-outline" href="/auth/signup">Sign up</a>
            </div>
          </div>
        </div>
      </main>
    );
  if (status === 'error') return <main className="p-6 text-red-600">Could not load profile. Please try again.</main>;
  if (!profile) return <main className="p-6">Loading...</main>;
  return (
    <main className="space-y-6">
      <h1 className="text-2xl font-semibold">My Profile</h1>
      <form onSubmit={saveProfile} className="grid gap-3 max-w-3xl">
        <input className="border rounded p-2" placeholder="Full name" value={profile.fullName || ''} onChange={(e) => setProfile({ ...profile, fullName: e.target.value })} />
        <input className="border rounded p-2" placeholder="Primary specialization" value={profile.specialization || ''} onChange={(e) => setProfile({ ...profile, specialization: e.target.value })} />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <input className="border rounded p-2" placeholder="Country" value={profile.country || ''} onChange={(e) => setProfile({ ...profile, country: e.target.value })} />
          <input className="border rounded p-2" placeholder="State/Province" value={profile.stateProvince || ''} onChange={(e) => setProfile({ ...profile, stateProvince: e.target.value })} />
          <input className="border rounded p-2" placeholder="City" value={profile.city || ''} onChange={(e) => setProfile({ ...profile, city: e.target.value })} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <select className="border rounded p-2" value={profile.gender || ''} onChange={(e) => setProfile({ ...profile, gender: e.target.value as any })}>
            <option value="">Gender</option>
            <option>Female</option>
            <option>Male</option>
            <option>Non-binary</option>
            <option>Prefer not to say</option>
          </select>
          <input className="border rounded p-2" placeholder="Date of birth" type="date" value={profile.dateOfBirth || ''} onChange={(e) => setProfile({ ...profile, dateOfBirth: e.target.value })} />
          <input className="border rounded p-2" placeholder="Phone" value={profile.phone || ''} onChange={(e) => setProfile({ ...profile, phone: e.target.value })} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <input className="border rounded p-2" placeholder="Years of experience" type="number" value={profile.yearsOfExperience || 0} onChange={(e) => setProfile({ ...profile, yearsOfExperience: Number(e.target.value) })} />
          <input className="border rounded p-2" placeholder="Hospital/Clinic" value={profile.hospitalOrClinic || ''} onChange={(e) => setProfile({ ...profile, hospitalOrClinic: e.target.value })} />
        </div>

        <textarea className="border rounded p-2" placeholder="Education" value={profile.education || ''} onChange={(e) => setProfile({ ...profile, education: e.target.value })} />
        <input className="border rounded p-2" placeholder="Languages (comma separated)" value={profile.languages || ''} onChange={(e) => setProfile({ ...profile, languages: e.target.value })} />
        <textarea className="border rounded p-2" placeholder="Short bio" value={profile.bio || ''} onChange={(e) => setProfile({ ...profile, bio: e.target.value })} />

        {message && (
          <div className={message.type === 'success' ? 'text-green-700' : 'text-red-600'}>{message.text}</div>
        )}
        <button disabled={saving} className="btn btn-primary disabled:opacity-60" type="submit">{saving ? 'Saving...' : 'Save'}</button>
      </form>

      <p className="text-sm">Verification: <span className="font-medium">{profile.verificationStatus}</span></p>
    </main>
  );
}


