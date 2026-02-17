import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { getProducts } from "../api/products";
import { categories } from "../data/categories";
import { slugify } from "../utils/slugify";

export default function ProductDetail() {
  const { categorySlug, productSlug } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    getProducts().then((data) => {
      const match = data.find(
        (p) =>
          categories[p.category_id].slug === categorySlug &&
          slugify(p.title) === productSlug
      );
      setProduct(match);
    });
  }, [categorySlug, productSlug]);

  if (!product) {
    return (
      <div style={{ padding: "2rem" }}>
        <h1>Product Not Found</h1>
      </div>
    );
  }

  const cat = categories[product.category_id];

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

        <p style={{ fontSize: "1.2rem", color: "#444" }}>
          <strong>Brand:</strong> {product.brand}
        </p>

        <p style={{ fontSize: "1.2rem", color: "#444" }}>
          <strong>Category:</strong> {cat.name}
        </p>

        <p style={{ fontSize: "1.2rem", color: "#444" }}>
          <strong>Price:</strong> ${product.retail_price}
        </p>

        <p style={{ fontSize: "1.2rem", color: "#444" }}>
          <strong>Cost:</strong> ${product.cost_price}
        </p>

        <p style={{ fontSize: "1.2rem", color: "#444" }}>
          <strong>Stock:</strong> {product.stock}
        </p>

        <p style={{ fontSize: "1.2rem", color: "#444" }}>
          <strong>Warehouse:</strong> {product.warehouse_location}
        </p>

        <hr style={{ margin: "1.5rem 0" }} />

        <p style={{ fontSize: "1.1rem", lineHeight: "1.6" }}>
          {product.description}
        </p>
      </div>
    </div>
  );
}
