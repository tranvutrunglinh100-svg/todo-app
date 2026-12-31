const API = 'https://dummyjson.com/auth';

async function goi(ten, duongDan, options) {
  const res = await fetch(API + duongDan, options);
  const data = await res.json();
  console.log(`\n--- ${ten}: ${res.status} ---`);
  console.log(data);
  return data;
}

const post = (body) => ({
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(body),
});
const bearer = (token) => ({ headers: { Authorization: `Bearer ${token}` } });

const login = await goi('Dang nhap', '/login', post({ username: 'emilys', password: 'emilyspass' }));
await goi('Xem toi la ai', '/me', bearer(login.accessToken));
await goi('Lam moi token', '/refresh', post({ refreshToken: login.refreshToken }));
await goi('Sai mat khau', '/login', post({ username: 'emilys', password: 'sai' }));
await goi('Sai token', '/me', bearer('token-sai'));