import { Suspense } from 'react';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { logout } from '../login/actions';

async function Profile() {
  const token = (await cookies()).get('accessToken')?.value;
  if (!token) redirect('/login');

  const res = await fetch('https://dummyjson.com/auth/me', {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) redirect('/login');
  const user = await res.json();

  return <p>Xin chào {user.firstName} {user.lastName} ({user.email})</p>;
}

export default function ProfilePage() {
  return (
    <main style={{ padding: 24 }}>
      <Suspense fallback={<p>Đang tải...</p>}>
        <Profile />
      </Suspense>
      <form action={logout}>
        <button style={{ border: '1px solid gray', padding: 6 }}>Đăng xuất</button>
      </form>
    </main>
  );
}