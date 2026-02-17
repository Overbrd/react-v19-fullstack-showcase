import { useEffect, useState } from "react";
import { getProducts } from "../api/products";
import { Link } from "react-router-dom";

export default function ProductList() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    getProducts().then(setProducts);
  }, []);

  return (
    <div style={{ padding: "2rem" }}>
      <h1 style={{ marginBottom: "1.5rem" }}>Inventory Products</h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
          gap: "1.5rem",
        }}
      >
        {products.map((p) => (
          <Link
            key={p.id}
            to={`/product/${p.id}`}
            style={{
              textDecoration: "none",
              color: "inherit",
              border: "1px solid #ddd",
              padding: "1rem",
              borderRadius: "8px",
              display: "block",
              transition: "0.2s",
            }}
          >
            <img
              src={p.image_url}
              alt={p.title}
              style={{
                width: "100%",
                height: "180px",
                objectFit: "cover",
                borderRadius: "6px",
              }}
            />
            <h3 style={{ marginTop: "0.75rem" }}>{p.title}</h3>
            <p style={{ color: "#666" }}>{p.brand}</p>
            <p style={{ fontWeight: "bold" }}>${p.retail_price}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
