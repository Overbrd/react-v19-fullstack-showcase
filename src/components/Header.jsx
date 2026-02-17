import { Link } from "react-router-dom";
import { categories } from "../data/categories";

export default function Header() {
  return (
    <header
      style={{
        background: "#222",
        color: "white",
        padding: "1rem 2rem",
        marginBottom: "2rem"
      }}
    >
      {/* Top Branding Row */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "1rem"
        }}
      >
        <Link to="/" style={{ color: "white", textDecoration: "none" }}>
          <h1 style={{ margin: 0 }}>React 19 Product Catalog Demo Site - Matthew Lind - February, 2025</h1>
        </Link>

        <Link
          to="/all-products"
          style={{
            color: "white",
            textDecoration: "none",
            fontSize: "1.1rem"
          }}
        >
          All Products
        </Link>
      </div>

      {/* Category Navigation */}
	<nav>
	  <ul
		style={{
		  display: "flex",
		  flexWrap: "wrap",
		  gap: "0.5rem",
		  listStyle: "none",
		  padding: 0,
		  margin: 0,
		  alignItems: "center"
		}}
	  >
		{Object.entries(categories).map(([id, cat], index, arr) => (
		  <li key={id} style={{ display: "flex", alignItems: "center" }}>
			<Link
			  to={`/category/${cat.slug}`}
			  style={{ color: "#ddd", textDecoration: "none" }}
			>
			  {cat.name}
			</Link>

			{/* Separator — only show if NOT the last item */}
			{index < arr.length - 1 && (
			  <span style={{ margin: "0 0.5rem", color: "#555" }}>|</span>
			)}
		  </li>
		))}
	  </ul>
	</nav>

    </header>
  );
}
