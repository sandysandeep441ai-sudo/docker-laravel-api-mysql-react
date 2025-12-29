import { useCallback, useEffect, useMemo, useState } from "react";
import {
  createProduct,
  deleteProduct,
  listProducts,
  updateProduct,
  uploadProductImages,
  listCategories,
} from "../api/products";

const emptyForm = {
  name: "",
  price: "",
  description: "",
  category_id: "",
};

export default function useProducts() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [imageFiles, setImageFiles] = useState([]);
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);

  const isEditMode = useMemo(() => editingId !== null, [editingId]);


  const onImagesChange = (e) => {
    setImageFiles(Array.from(e.target.files ?? []));
  };
  const loadProducts = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const json = await listProducts();
      setProducts(json.data ?? []);
    } catch (e) {
      setError(e?.message ?? "Unknown error");
    } finally {
      setLoading(false);
    }
  }, []);

  const loadCategories = useCallback(async () => {
    try {
      const json = await listCategories();
      setCategories(Array.isArray(json) ? json : (json.data ?? []));
    } catch (e) {
      console.error("Failed to load categories:", e);
      setCategories([]);
    }
  }, []);

  useEffect(() => {
    loadProducts();
    loadCategories();
  }, [loadProducts, loadCategories]);

  const onChange = (key) => (e) => {
    setForm((prev) => ({ ...prev, [key]: e.target.value }));
  };

  const startEdit = (p) => {
    setEditingId(p.id);
    setForm({
      name: p.name ?? "",
      price: String(p.price ?? ""),
      description: p.description ?? "",
      sku: p.sku ?? "",
      stock_quantity: String(p.stock_quantity ?? 0),
    });
    setImageFiles([]);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setForm(emptyForm);
  };

  const submit = async (e) => {
    e.preventDefault();
    let product;
    try {
      setSaving(true);
      setError("");

      const payload = {
        name: form.name,
        description: form.description,
        price: Number(form.price),
        sku: form.sku,
        stock_quantity: Number(form.stock_quantity),
        category_id: Number(form.category_id) || undefined,
      };

      if (isEditMode) {
        product = await updateProduct(editingId, payload);
      } else {
        product = await createProduct(payload);
      }
      const productId = product?.id ?? editingId;
      if (imageFiles.length > 0 && productId) {
        await uploadProductImages(productId, imageFiles, true); // true = set first uploaded as primary
        setImageFiles([]);
      }

      cancelEdit();
      await loadProducts();
    } catch (e) {
      setError(e?.message ?? "Unknown error");
    } finally {
      setSaving(false);
    }
  };

  const remove = async (id) => {
    if (!confirm("Delete this product?")) return;

    try {
      setError("");
      await deleteProduct(id);
      await loadProducts();
    } catch (e) {
      setError(e?.message ?? "Unknown error");
    }
  };

  return {
    loading,
    saving,
    error,
    products,
    form,
    categories,
    isEditMode,
    onChange,
    onImagesChange,
    submit,
    startEdit,
    cancelEdit,
    remove,
  };
}