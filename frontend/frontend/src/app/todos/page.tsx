import { Suspense } from 'react';
import { revalidatePath } from 'next/cache';

type Todo = { id: number; todo: string; completed: boolean };

const API = 'http://localhost:3001/todos';

async function addTodo(formData: FormData) {
  'use server';
  await fetch(`${API}/add`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ todo: formData.get('todo'), userId: 1 }),
  });
  revalidatePath('/todos');
}

async function toggleTodo(id: number, completed: boolean) {
  'use server';
  await fetch(`${API}/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ completed: !completed }),
  });
  revalidatePath('/todos');
}

async function deleteTodo(id: number) {
  'use server';
  await fetch(`${API}/${id}`, { method: 'DELETE' });
  revalidatePath('/todos');
}

async function TodoList() {
  const res = await fetch(API, { cache: 'no-store' });
  const { todos }: { todos: Todo[] } = await res.json();

  return (
    <ul>
      {todos.map((t) => (
        <li key={t.id} style={{ display: 'flex', gap: 8, marginBottom: 6 }}>
  <form action={toggleTodo.bind(null, t.id, t.completed)}>
    <button>{t.completed ? '✅' : '⬜'}</button>
  </form>
  <span>{t.todo}</span>
  <form action={deleteTodo.bind(null, t.id)}>
    <button style={{ color: 'red' }}>Xóa</button>
  </form>
</li>
      ))}
    </ul>
  );
}

export default function TodosPage() {
  return (
    <main style={{ padding: 24 }}>
      <h1 style={{ fontSize: 24, fontWeight: 'bold' }}>Danh sach cong viec</h1>

      <form action={addTodo} style={{ margin: '12px 0' }}>
        <input
          name="todo"
          required
          placeholder="Nhập việc mới"
          style={{ border: '1px solid gray', padding: 6, marginRight: 8 }}
        />
        <button style={{ border: '1px solid gray', padding: '6px 12px' }}>Thêm</button>
      </form>

      <Suspense fallback={<p>Đang tải...</p>}>
        <TodoList />
      </Suspense>
    </main>
  );
}
