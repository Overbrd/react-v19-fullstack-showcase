import { useEffect, useState } from "react";
import { getProducts } from "../api/products";
import { Link } from "react-router-dom";
import { categories } from "../data/categories";
import { suppliers } from "../data/suppliers";   // <-- NEW
import { slugify } from "../utils/slugify";

export default function AllProducts() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    getProducts().then((data) => setProducts(data));
  }, []);

  return (
    <div style={{ padding: "2rem", maxWidth: "1400px", margin: "0 auto" }}>
      <h1 style={{ marginBottom: "1.5rem" }}>All Products</h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
          gap: "2rem"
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
                borderRadius: "10px",
                display: "flex",
                flexDirection: "column",
                height: "320px",
                justifyContent: "space-between",
                background: "white",
                boxShadow: "0 2px 6px rgba(0,0,0,0.08)",
                transition: "transform 0.2s ease, box-shadow 0.2s ease"
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-4px)";
                e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.15)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 2px 6px rgba(0,0,0,0.08)";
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

              <div>
                <h3 style={{ marginTop: "0.75rem", fontSize: "1.1rem" }}>
                  {p.title}
                </h3>

                <p style={{ color: "#666", margin: "0.25rem 0" }}>
                  {categories[p.category_id].name}
                </p>

                <p style={{ color: "#444", fontSize: "0.9rem" }}>
                  Supplier: {suppliers[p.supplier_id]?.name || "Unknown"}
                </p>

                <p style={{ fontWeight: "bold", marginTop: "0.5rem" }}>
                  ${p.retail_price}
                </p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
