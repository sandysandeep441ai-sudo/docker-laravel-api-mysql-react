const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:8000";

async function request(path, options) {
  const isFormData = options?.body instanceof FormData;
  const res = await fetch(`${API_URL}${path}`, {
    headers: {
      Accept: "application/json",
      ...(isFormData ? {} : { "Content-Type": "application/json" }),
      ...(options?.headers ?? {}),
    },
    ...options,
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`HTTP ${res.status}: ${text}`);
  }
  if (res.status === 204) return null;
  return res.json();
}

export async function listProducts() {
  return request("/api/products");
}

export async function createProduct(payload) {
  return request("/api/products", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function updateProduct(id, payload) {
  return request(`/api/products/${id}`, {
    method: "PATCH",
    body: JSON.stringify(payload),
  });
}

export async function deleteProduct(id) {
  return request(`/api/products/${id}`, {
    method: "DELETE",
  });
}

export async function listProductImages(productId) {
  return request(`/api/products/${productId}/images`);
}

export async function uploadProductImages(productId, files, isPrimary = false) {
  const formData = new FormData();
  files.forEach((file) => formData.append("images[]", file));
  if (isPrimary) formData.append("is_primary", "1");
  
  return request(`/api/products/${productId}/images`, {
    method: "POST",
    body: formData,
  });
}

export async function deleteProductImage(productId, imageId) {
  return request(`/api/products/${productId}/images/${imageId}`, {
    method: "DELETE",
  });
}

export async function listCategories() {
  return request("/api/categories");
}