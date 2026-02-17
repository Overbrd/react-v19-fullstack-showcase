import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { getProducts } from "../api/products";
import { categories } from "../data/categories";
import { suppliers } from "../data/suppliers";   // <-- NEW
import { slugify } from "../utils/slugify";

export default function ProductDetail() {
  const { productSlug } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getProducts().then((data) => {
      const match = data.find(
        (p) => slugify(p.title) === productSlug
      );

      setProduct(match);
      setLoading(false);
    });
  }, [productSlug]);

  if (loading) {
    return (
      <div style={{ padding: "2rem" }}>
        <h2>Loading product…</h2>
      </div>
    );
  }

  if (!product) {
    return (
      <div style={{ padding: "2rem" }}>
        <h1>Product Not Found</h1>
      </div>
    );
  }

  const cat = categories[product.category_id];
  const supplier = suppliers[product.supplier_id]; // <-- NEW

  return (
    <div
      style={{
        padding: "2rem",
        maxWidth: "1200px",
        margin: "0 auto",
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "2rem",
      }}
    >
      {/* LEFT: IMAGE */}
      <div>
        <img
          src={product.image_url}
          alt={product.title}
          style={{
            width: "100%",
            borderRadius: "10px",
            objectFit: "cover",
          }}
        />
      </div>

      {/* RIGHT: DETAILS */}
      <div>
        <h1 style={{ marginBottom: "1rem" }}>{product.title}</h1>

        <p><strong>Brand:</strong> {product.brand}</p>
        <p><strong>Category:</strong> {cat.name}</p>
        <p><strong>Supplier:</strong> {supplier?.name || "Unknown"}</p> {/* NEW */}
        <p><strong>Price:</strong> ${product.retail_price}</p>
        <p><strong>Cost:</strong> ${product.cost_price}</p>
        <p><strong>Stock:</strong> {product.stock}</p>
        <p><strong>Warehouse:</strong> {product.warehouse_location}</p>

        <hr style={{ margin: "1.5rem 0" }} />

        <p style={{ fontSize: "1.1rem", lineHeight: "1.6" }}>
          {product.description}
        </p>
      </div>
    </div>
  );
}

