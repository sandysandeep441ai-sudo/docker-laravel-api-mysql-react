import { Navigate, Route, Routes } from "react-router-dom";
import ProductsPage from "./pages/admin/ProductsPage";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/admin/products" replace />} />
      <Route path="/admin" element={<Navigate to="/admin/products" replace />} />
      <Route path="/admin/products" element={<ProductsPage />} />
      <Route path="*" element={<Navigate to="/admin/products" replace />} />
    </Routes>
  );
}