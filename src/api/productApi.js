const BASE_URL = 'https://dummyjson.com';

export async function fetchProducts(limit = 100) {
  const res = await fetch(`${BASE_URL}/products?limit=${limit}`);
  if (!res.ok) throw new Error('Gagal memuat produk');
  const data = await res.json();
  return data.products;
}

export async function fetchCategories() {
  const res = await fetch(`${BASE_URL}/products/categories`);
  if (!res.ok) throw new Error('Gagal memuat kategori');
  const data = await res.json();
  return data.map((c) => (typeof c === 'string' ? c : c.slug));
}

export async function loginUser(username, password) {
  const res = await fetch(`${BASE_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password }),
  });
  if (!res.ok) throw new Error('Username atau password salah');
  return res.json();
}