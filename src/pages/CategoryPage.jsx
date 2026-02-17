import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getProducts } from "../api/products";
import { Link } from "react-router-dom";
import { categories } from "../data/categories";
import { slugify } from "../utils/slugify";


export default function CategoryPage() {
  const { slug } = useParams();
  const [products, setProducts] = useState([]);

  // Convert slug → category_id safely
  const categoryId = Number(
    Object.keys(categories).find(
      (id) => categories[id].slug === slug
    )
  );

  useEffect(() => {
    if (!categoryId) return; // safe: inside hook, not conditional hook call

    getProducts().then((data) => {
      const filtered = data.filter(
        (p) => p.category_id === categoryId
      );
      setProducts(filtered);
    });
  }, [slug, categoryId]);

  return (
    <div style={{ padding: "2rem" }}>
      {/* If slug is invalid, show fallback UI */}
      {!categoryId ? (
        <>
          <h1>Category Not Found</h1>
          <p>The category “{slug}” does not exist.</p>
          <Link to="/">Return Home</Link>
        </>
      ) : (
        <>
          <h1>{categories[categoryId].name}</h1>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
              gap: "1.5rem"
            }}
          >
            {products.map((p) => (
		<Link
		  key={p.id}
		  to={`/${categories[p.category_id].slug}/${slugify(p.title)}`}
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
		  </div>
		</Link>

            ))}
          </div>
        </>
      )}
    </div>
  );
}
