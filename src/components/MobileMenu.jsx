import { Link } from "react-router-dom";
import { categories } from "../data/categories";
import { suppliers } from "../data/suppliers";
import { useState } from "react";

export default function MobileMenu() {
  const [open, setOpen] = useState(false);
  const [openSection, setOpenSection] = useState(null);

  const openDrawer = () => {
    setOpen(true);
    document.body.classList.add("drawer-open");
  };

  const closeDrawer = () => {
    setOpen(false);
    document.body.classList.remove("drawer-open");
  };

  // NEW: toggle function
  const toggleDrawer = () => {
    if (open) {
      closeDrawer();
    } else {
      openDrawer();
    }
  };

  return (
    <>
      {/* Hamburger */}
      <button
        onClick={toggleDrawer}   // UPDATED
        style={{
          background: "none",
          border: "none",
          color: "white",
          fontSize: "1.8rem",
          cursor: "pointer"
        }}
      >
        ☰
      </button>

      {/* Slide-out drawer */}
      <div
        className="mobile-only mobile-drawer"
        style={{
          position: "fixed",
          top: 0,
          left: open ? 0 : "-300px",
          width: "300px",
          height: "100vh",
          background: "#fff",
          boxShadow: "2px 0 10px rgba(0,0,0,0.2)",
          padding: "1.5rem",
          transition: "left 0.3s ease",
          zIndex: 3000,
          overflowY: "auto"
        }}
      >
        <button
          onClick={closeDrawer}
          style={{
            background: "none",
            border: "none",
            fontSize: "1.5rem",
            cursor: "pointer",
            marginBottom: "1rem"
          }}
        >
          ✕
        </button>

        {/* Top-level links */}
        <Link to="/" style={mobileLink} onClick={closeDrawer}>
          Home
        </Link>

        <Link to="/all-products" style={mobileLink} onClick={closeDrawer}>
          All Products
        </Link>

        {/* Categories */}
        <div>
          <div
            style={mobileSectionHeader}
            onClick={() =>
              setOpenSection(openSection === "categories" ? null : "categories")
            }
          >
            Categories ▾
          </div>

          {openSection === "categories" && (
            <div style={mobileSection}>
              {Object.values(categories).map((c) => (
                <Link
                  key={c.slug}
                  to={`/category/${c.slug}`}
                  style={mobileLink}
                  onClick={closeDrawer}
                >
                  {c.name}
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* Suppliers */}
        <div>
          <div
            style={mobileSectionHeader}
            onClick={() =>
              setOpenSection(openSection === "suppliers" ? null : "suppliers")
            }
          >
            Suppliers ▾
          </div>

          {openSection === "suppliers" && (
            <div style={mobileSection}>
              {Object.values(suppliers).map((s) => (
                <Link
                  key={s.slug}
                  to={`/supplier/${s.slug}`}
                  style={mobileLink}
                  onClick={closeDrawer}
                >
                  {s.name}
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}

const mobileLink = {
  display: "block",
  padding: "0.5rem 0",
  color: "#222",
  textDecoration: "none",
  fontSize: "1.1rem"
};

const mobileSectionHeader = {
  fontWeight: "bold",
  fontSize: "1.2rem",
  padding: "0.75rem 0",
  cursor: "pointer"
};

const mobileSection = {
  paddingLeft: "1rem",
  marginBottom: "1rem"
};
