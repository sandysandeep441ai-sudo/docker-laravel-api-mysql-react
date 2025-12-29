export default function ProductTable({ products, onEdit, onDelete }) {
  return (
    <table border="1" cellPadding="8" style={{ borderCollapse: "collapse" }}>
      <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Price</th>
          <th>SKU</th>
          <th>Category</th>
          <th>Stock</th>
          <th>Description</th>
          <th>Image</th>
          <th>Actions</th>
        </tr>
      </thead>

      <tbody>
        {products.map((p) => (
            
          <tr key={p.id}>
            <td>{p.id}</td>
            <td>{p.name}</td>
            <td>{p.price}</td>
            <td>{p.sku || "N/A"}</td>
            <td>{p.category?.name || "N/A"}</td>
            <td>{p.stock_quantity ?? "N/A"}</td>
            <td>{p.description}</td>
            <td>
              <div style={{ fontSize: 10 }}>{p.primary_image_url}</div>
              {p.primary_image_url ? (
                <img
                  src={p.primary_image_url}
                  alt={p.name}
                  style={{ width: 48, height: 48, objectFit: "cover", borderRadius: 6 }}
                />
              ) : (
                <span style={{ color: "#777" }}>—</span>
              )}
            </td>                                               
            <td>
              <button onClick={() => onEdit(p)}>Edit</button>{" "}
              <button onClick={() => onDelete(p.id)}>Delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}