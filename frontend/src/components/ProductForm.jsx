function ProductForm({
  form,
  isEditMode,
  saving,
  onChange,
  onSubmit,
  onCancel,
  onImagesChange,
  categories,
}) {
  return (
    <form onSubmit={onSubmit} style={{ marginBottom: 16 }}>
      <div style={{ display: "grid", gap: 8, maxWidth: 480 }}>
        <input placeholder="Name" value={form.name} onChange={onChange("name")} />

        <input
          placeholder="Price (e.g. 99.99)"
          value={form.price}
          onChange={onChange("price")}
        />
      
        <input
          placeholder="SKU"
          value={form.sku}
          onChange={onChange("sku")}
        />
      
        <input
          placeholder="Stock Quantity"
          type="number"
          value={form.stock_quantity}
          onChange={onChange("stock_quantity")}
        />
      
        <select value={form.category_id} onChange={onChange("category_id")}>
          <option value="">Select Category</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.name}
            </option>
          ))}
        </select>

        <textarea
          placeholder="Description"
          value={form.description}
          onChange={onChange("description")}
          rows={3}
        />

        <input type="file" onChange={onImagesChange} multiple accept="image/*" />


        <div style={{ display: "flex", gap: 8 }}>
          <button type="submit" disabled={saving}>
            {saving ? "Saving..." : isEditMode ? "Update Product" : "Create Product"}
          </button>

          {isEditMode && (
            <button type="button" onClick={onCancel} disabled={saving}>
              Cancel
            </button>
          )}
        </div>
      </div>
    </form>
  );
}

export default ProductForm;