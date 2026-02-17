import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div
      style={{
        padding: "4rem 2rem",
        textAlign: "center",
        maxWidth: "700px",
        margin: "0 auto"
      }}
    >
      <h1 style={{ fontSize: "3rem", marginBottom: "1rem" }}>404</h1>
      <h2 style={{ marginBottom: "1.5rem", color: "#666" }}>
        Page Not Found
      </h2>

      <p style={{ marginBottom: "2rem", color: "#888", lineHeight: 1.6 }}>
        The page you’re looking for doesn’t exist or may have been moved.
      </p>

      <Link
        to="/"
        style={{
          display: "inline-block",
          padding: "0.75rem 1.5rem",
          background: "#222",
          color: "white",
          textDecoration: "none",
          borderRadius: "6px",
          fontSize: "1rem"
        }}
      >
        Return Home
      </Link>
    </div>
  );
}
