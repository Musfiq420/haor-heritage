'use client'

import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';

export default function ProfilePage() {
  const { user, logout, isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-8">
        <div className="rounded border border-zinc-200 bg-white p-6 text-center">
          <p className="mb-4">You need to be logged in to view your profile.</p>
          <Link href="/login" className="rounded bg-emerald-600 px-4 py-2 font-medium text-white hover:bg-emerald-700">
            Go to login
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="mb-6 text-2xl font-semibold">Profile</h1>
      <div className="space-y-2 rounded border border-zinc-200 bg-white p-6">
        <div><span className="text-zinc-600">Name:</span> <span className="font-medium">{user.name}</span></div>
        <div><span className="text-zinc-600">Email:</span> <span className="font-medium">{user.email}</span></div>
        <button onClick={logout} className="mt-4 rounded border border-zinc-300 px-4 py-2 text-sm hover:bg-zinc-50">Logout</button>
      </div>
    </div>
  );
}
