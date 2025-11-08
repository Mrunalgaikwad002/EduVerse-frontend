"use client";
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { apiFetch, getAuthToken, setAuthToken } from '../../lib/api';

export default function Header() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = getAuthToken();
    if (!token) return;
    apiFetch('/auth/profile').then((res) => setUser(res.user)).catch(() => setUser(null));
  }, []);

  return (
    <header className="w-full border-b bg-white/80 backdrop-blur">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-4 py-4">
        <Link href="/" className="font-semibold text-xl md:text-2xl flex items-center gap-2">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full text-white" style={{ backgroundImage: 'linear-gradient(135deg,#6366f1 0%, #06b6d4 100%)' }}>E</span>
          <span className="text-gray-900"><span className="text-brand-600">Edu</span>Verse</span>
        </Link>
        <nav className="flex items-center gap-5">
          <Link href="/courses" className="text-base text-gray-700 hover:text-gray-900">Courses</Link>
          {user ? (
            <button className="text-base text-gray-700 hover:text-gray-900" onClick={() => { setAuthToken(null); setUser(null); }}>Logout</button>
          ) : (
            <>
              <Link href="/login" className="text-base text-gray-700 hover:text-gray-900">Login</Link>
              <Link href="/register" className="text-base inline-flex items-center rounded-md text-white px-4 py-2 hover:opacity-90" style={{ backgroundImage: 'linear-gradient(135deg,#6366f1 0%, #06b6d4 100%)' }}>Sign up</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}


