import { Item } from './types';

const base = import.meta.env.VITE_API_BASE_URL ?? '/api';

async function request<T>(path: string, options: RequestInit = {}) {
  const res = await fetch(`${base}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  if (!res.ok) {
    throw new Error(await res.text());
  }
  return res.json() as Promise<T>;
}

export const api = {
  list: () => request<Item[]>('/items'),
  get: (id: number) => request<Item>(`/items/${id}`),
  create: (item: Partial<Item>) => request<Item>('/items', {
    method: 'POST',
    body: JSON.stringify(item),
  }),
  update: (id: number, item: Partial<Item>) => request<Item>(`/items/${id}`, {
    method: 'PUT',
    body: JSON.stringify(item),
  }),
  remove: (id: number) => request<{ deleted: true }>(`/items/${id}`, {
    method: 'DELETE',
  }),
};
