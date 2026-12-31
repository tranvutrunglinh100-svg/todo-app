'use client';
import { useActionState } from 'react';
import { login } from './actions';

export default function LoginPage() {
  const [error, action, pending] = useActionState(login, '');
  const box = { display: 'block', border: '1px solid gray', padding: 6, marginBottom: 8 };

  return (
    <form action={action} style={{ padding: 24 }}>
      <h1>Đăng nhập</h1>
      <input name="username" placeholder="Tên đăng nhập" required style={box} />
      <input name="password" type="password" placeholder="Mật khẩu" required style={box} />
      <button disabled={pending} style={box}>{pending ? 'Đang gửi...' : 'Đăng nhập'}</button>
      {error && <p style={{ color: 'red' }}>{error}</p>}
    </form>
  );
}