import { Link } from "react-router-dom";
import { suppliers } from "../data/suppliers";
import { useEffect, useState } from "react";
import { getProducts } from "../api/products";

export default function SupplierDirectory() {
  const [counts, setCounts] = useState({});

  useEffect(() => {
    getProducts().then((data) => {
      const grouped = {};

      data.forEach((p) => {
        grouped[p.supplier_id] = (grouped[p.supplier_id] || 0) + 1;
      });

      setCounts(grouped);
    });
  }, []);

  return (
    <div style={{ padding: "2rem", maxWidth: "1200px", margin: "0 auto" }}>
      <h1 style={{ marginBottom: "1.5rem" }}>Supplier Directory</h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
          gap: "1.5rem"
        }}
      >
        {Object.values(suppliers).map((s) => (
          <Link
            key={s.id}
            to={`/supplier/${s.slug}`}
            style={{
              textDecoration: "none",
              color: "inherit"
            }}
          >
            <div
              style={{
                border: "1px solid #ddd",
                padding: "1.25rem",
                borderRadius: "10px",
                background: "white",
                boxShadow: "0 2px 6px rgba(0,0,0,0.08)",
                transition: "transform 0.2s ease, boxShadow 0.2s ease"
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-4px)";
                e.currentTarget.style.boxShadow =
                  "0 4px 12px rgba(0,0,0,0.15)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow =
                  "0 2px 6px rgba(0,0,0,0.08)";
              }}
            >
              <h2 style={{ marginBottom: "0.5rem" }}>{s.name}</h2>

              <p style={{ margin: "0.25rem 0", color: "#444" }}>
                <strong>Email:</strong> {s.contact_email}
              </p>

              <p style={{ margin: "0.25rem 0", color: "#444" }}>
                <strong>Phone:</strong> {s.phone}
              </p>

              <p style={{ margin: "0.25rem 0", color: "#444" }}>
                <strong>Address:</strong> {s.address}
              </p>

              <p style={{ margin: "0.25rem 0", color: "#444" }}>
                <strong>Country:</strong> {s.country}
              </p>

              <p style={{ marginTop: "0.75rem", color: "#666" }}>
                {counts[s.id] || 0} product
                {counts[s.id] === 1 ? "" : "s"}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
