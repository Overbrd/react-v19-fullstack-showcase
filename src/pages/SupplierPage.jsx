import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { getProducts } from "../api/products";
import { suppliers } from "../data/suppliers";
import { categories } from "../data/categories";
import { slugify } from "../utils/slugify";

export default function SupplierPage() {
  const { supplierSlug } = useParams();
  const [products, setProducts] = useState([]);

  // Find supplier by slug
  const supplier = Object.values(suppliers).find(
    (s) => s.slug === supplierSlug
  );

  useEffect(() => {
    if (!supplier) return;

    getProducts().then((data) => {
      const filtered = data.filter(
        (p) => p.supplier_id === supplier.id
      );
      setProducts(filtered);
    });
  }, [supplier]);

  if (!supplier) {
    return (
      <div style={{ padding: "2rem" }}>
        <h1>Supplier Not Found</h1>
        <p>The supplier “{supplierSlug}” does not exist.</p>
        <Link to="/">Return Home</Link>
      </div>
    );
  }

  return (
    <div style={{ padding: "2rem" }}>
      <h1>Products from {supplier.name}</h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
          gap: "1.5rem",
          marginTop: "2rem"
        }}
      >
        {products.map((p) => (
          <Link
            key={p.id}
            to={`/products/${slugify(p.title)}`}
            style={{ textDecoration: "none", color: "inherit" }}
          >
            <div
              style={{
                border: "1px solid #ddd",
                padding: "1rem",
                borderRadius: "8px",
                display: "flex",
                flexDirection: "column",
                height: "250px",
                justifyContent: "space-between"
              }}
            >
              <img
                src={p.image_url}
                alt={p.title}
                style={{
                  width: "100%",
                  height: "180px",
                  objectFit: "cover",
                  borderRadius: "6px"
                }}
              />

              <h3 style={{ marginTop: "0.75rem" }}>{p.title}</h3>
              <p style={{ color: "#666", fontSize: "0.9rem", marginTop: "-0.75rem" }}>
                {categories[p.category_id].name}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
