// components/ProtectedRoute.jsx
'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function ProtectedRoute({ children, allowedRoles }) {
  const [user, setUser] = useState(null);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) return router.push('/login');

    (async () => {
      const res = await fetch('/api/auth/me', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (!res.ok || !allowedRoles.includes(data.role)) {
        return router.push('/unauthorized'); // optional page
      }
      setUser(data);
    })();
  }, [router, allowedRoles]);

  if (!user) return <div>Loading...</div>;
  return children;
}
