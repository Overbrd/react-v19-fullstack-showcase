import { categories } from "../data/categories";

export default function CategoryNav() {
  return (
    <nav style={{ padding: "1rem", background: "#f5f5f5" }}>
      <ul style={{ display: "flex", flexWrap: "wrap", gap: "1rem", listStyle: "none" }}>
        {Object.entries(categories).map(([id, cat]) => (
          <li key={id}>
            <Link to={`/category/${cat.slug}`} style={{ textDecoration: "none" }}>
              {cat.name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
