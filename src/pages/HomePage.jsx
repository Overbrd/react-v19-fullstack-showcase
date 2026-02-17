import { useEffect, useState } from "react";
import { getProducts } from "../api/products";
import { Link } from "react-router-dom";
import { categories } from "../data/categories";
import { slugify } from "../utils/slugify";


export default function HomePage() {
  const [featured, setFeatured] = useState([]);

  useEffect(() => {
    getProducts().then(data => {
      // Pick the FIRST product in each category
      const map = new Map();
      data.forEach(p => {
        if (!map.has(p.category_id)) {
          map.set(p.category_id, p);
        }
      });
      setFeatured([...map.values()]);
    });
  }, []);

  return (
    <div style={{ padding: "0rem 2rem 2rem" }}>
      <h1>React 19 Demo - Developed by Matthew Lind 02/16/2026</h1>
	  <main className="home">
<section className="home-grid">
<div className="home-card">
<h2>Frontend (React Layer)</h2>
<ul>
<li>React 18/19</li>
<li>React Router</li>
<li>JavaScript (ES6+)</li>
<li>Responsive CSS</li>
<li>Dynamic mega‑menu</li>
<li>Mobile drawer navigation</li>
<li>Category grouping + supplier filtering</li>
<li>Reusable UI components</li>
<li>Responsive product grid and layout</li>
</ul>
</div>
<div className="home-card">
<h2>Backend (API Layer)</h2>
<ul>
<li>PHP 8+</li>
<li>Custom REST API (JSON endpoints)</li>
<li>/products</li>
<li>/categories</li>
<li>/suppliers</li>
<li>Product image hosting</li>
<li>cPanel hosting</li>
<li>Apache web server</li>
<li>Public directory for static assets</li>
</ul>
</div>
<div className="home-card">
<h2>Core Data & Architecture</h2>
<ul>
<li>JSON‑based product catalog</li>
<li>Category definitions with slugs</li>
<li>Supplier profiles with logos</li>
<li>Structured, scalable model mirroring real e‑commerce systems</li>
<li>Separation of concerns: React frontend + PHP API backend</li>
</ul>
</div>
</section>
</main>
	  <p>This fully operational (minus shopping cart) project is built on a modern full‑stack architecture that combines a React frontend with a custom PHP REST API. The frontend uses React 18/19, React Router, ES6 JavaScript, and responsive CSS to deliver a smooth, intuitive interface with features like a dynamic mega‑menu, mobile drawer navigation, category grouping, supplier filtering, and a clean product grid. The UI is designed to feel production‑ready, with reusable components, consistent spacing, and a layout that adapts seamlessly across devices.</p>

<p>The backend is powered by PHP 8+ and exposes structured JSON endpoints for products, categories, suppliers, and hosted product images. It runs on a cPanel/Apache environment, with assets stored in a dedicated public directory for fast, reliable delivery. Data is organized into a clear model that includes a JSON‑based product catalog, category definitions with slugs, and supplier profiles with logos. Together, these layers form a scalable, maintainable system that mirrors real‑world e‑commerce and inventory management tools.</p>

	  <h2>Product Categories</h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
          gap: "1.5rem"
        }}
      >
        {featured.map(p => {
          const cat = categories[p.category_id]; // { name, slug }

          return (
            <Link
              key={p.id}
              to={`/${categories[p.category_id].slug}/${slugify(p.title)}`}
              style={{ textDecoration: "none", color: "inherit" }}
            >
              <div
                style={{
                  border: "1px solid #ddd",
                  padding: "1rem",
                  borderRadius: "8px"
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
                <h3>{cat.name}</h3>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

