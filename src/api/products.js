const API_BASE = "https://matthewlind.com/react-api";

export async function getProducts() {
  const res = await fetch(`${API_BASE}/products.php`);
  return res.json();
}

export async function getProduct(id) {
  const res = await fetch(`${API_BASE}/products.php?id=${id}`);
  return res.json();
}
