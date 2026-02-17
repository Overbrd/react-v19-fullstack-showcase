import { BrowserRouter, Routes, Route } from "react-router-dom";
import ProductList from "./pages/ProductList";
import ProductDetail from "./pages/ProductDetail";
import CategoryPage from "./pages/CategoryPage";
import HomePage from "./pages/HomePage";
import Layout from "./components/Layout";
import AllProducts from "./pages/AllProducts";
import SupplierPage from "./pages/SupplierPage";
import NotFound from "./pages/NotFound";
import SupplierDirectory from "./pages/SupplierDirectory";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Layout wrapper */}
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="all-products" element={<AllProducts />} />
		  <Route path="/products" element={<ProductList />} />
          <Route path="/category/:slug" element={<CategoryPage />} />
          <Route path="/:categorySlug/:productSlug" element={<ProductDetail />} />
		  <Route path="supplier/:supplierSlug" element={<SupplierPage />} />
		  <Route path="suppliers" element={<SupplierDirectory />} />
		  <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

