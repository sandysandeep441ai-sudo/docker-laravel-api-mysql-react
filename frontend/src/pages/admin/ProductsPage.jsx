import ProductTable from "../../components/ProductTable";
import ProductForm from "../../components/ProductForm";
import useProducts from "../../hooks/useProducts";

export default function ProductsPage() {
  const {
    loading,
    saving,
    error,
    products,
    form,
    isEditMode,
    onChange,
    submit,
    startEdit,
    cancelEdit,
    remove,
    onImagesChange,
    categories,
  } = useProducts();

  return (
    <div style={{ padding: 20, fontFamily: "system-ui, Arial" }}>
      <h1>Products (Admin)</h1>

      <ProductForm
        form={form}
        isEditMode={isEditMode}
        saving={saving}
        onChange={onChange}
        onSubmit={submit}
        onCancel={cancelEdit}
        onImagesChange={onImagesChange}
        categories={categories}
        />

      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "crimson" }}>Error: {error}</p>}

      {!loading && !error && (
        <ProductTable products={products} onEdit={startEdit} onDelete={remove} />
      )}
    </div>
  );
}