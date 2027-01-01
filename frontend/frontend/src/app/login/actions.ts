'use server';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

export async function login(_prev: string, formData: FormData) {
  const res = await fetch('https://dummyjson.com/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      username: formData.get('username'),
      password: formData.get('password'),
    }),
  });
  const data = await res.json();
  if (!res.ok) return data.message as string;

  (await cookies()).set('accessToken', data.accessToken, { httpOnly: true, maxAge: 1800 });
  redirect('/profile');
}

export async function logout() {
  (await cookies()).delete('accessToken');
  redirect('/login');
}