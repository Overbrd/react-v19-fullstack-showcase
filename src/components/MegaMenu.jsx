import { Link } from "react-router-dom";
import { categories } from "../data/categories";
import { suppliers } from "../data/suppliers";
import { useState } from "react";
import MobileMenu from "./MobileMenu";

// --- CATEGORY GROUPING ---
const categoryGroups = {
  "Computers & Tablets": ["laptops", "desktops", "tablets", "monitors"],
  "Smartphones & Wearables": ["smartphones", "smartwatches"],
  "Cameras & Photo": ["cameras", "lenses", "drones"],
  "Audio": ["headphones", "speakers", "microphones"],
  "Networking": ["routers", "switches", "access-points"],
  "Office & Accessories": ["printers", "scanners", "keyboards", "mice"]
};

export default function MegaMenu() {
  const [openMenu, setOpenMenu] = useState(null);

  return (
    <nav
      style={{
        background: "#222",
        color: "white",
        padding: "1rem 2rem",
        display: "flex",
        alignItems: "center",
        gap: "2rem",
        position: "sticky",
        top: 0,
        zIndex: 2000,
        boxShadow: "0 2px 6px rgba(0,0,0,0.25)"
      }}
    >
      {/* DESKTOP NAV */}
      <div className="desktop-only" style={{ display: "flex", gap: "2rem" }}>
        <Link to="/" style={linkStyle}>Home</Link>
        <Link to="/all-products" style={linkStyle}>All Products</Link>

        {/* CATEGORIES */}
        <div
          style={menuWrapper}
          onMouseEnter={() => setOpenMenu("categories")}
          onMouseLeave={() => setOpenMenu(null)}
        >
          <span style={linkStyle}>Categories ▾</span>

          {openMenu === "categories" && (
            <div style={megaPanel}>
              <h3 style={panelTitle}>Product Categories</h3>

              <div style={groupGrid}>
                {Object.entries(categoryGroups).map(([groupName, slugs]) => (
                  <div key={groupName} style={{ marginBottom: "1rem" }}>
                    <h4 style={groupTitle}>{groupName}</h4>

                    {slugs.map((slug) => {
                      const c = Object.values(categories).find(
                        (cat) => cat.slug === slug
                      );
                      if (!c) return null;

                      return (
                        <Link
                          key={c.slug}
                          to={`/category/${c.slug}`}
                          style={panelItem}
                        >
                          {c.name}
                        </Link>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* SUPPLIERS */}
        <div
          style={menuWrapper}
          onMouseEnter={() => setOpenMenu("suppliers")}
          onMouseLeave={() => setOpenMenu(null)}
        >
          <span style={linkStyle}>Suppliers ▾</span>

          {openMenu === "suppliers" && (
            <div style={megaPanel}>
              <h3 style={panelTitle}>Suppliers</h3>

              <div style={supplierGrid}>
                {Object.values(suppliers).map((s) => (
                  <Link
                    key={s.slug}
                    to={`/supplier/${s.slug}`}
                    style={supplierItem}
                  >
                    {s.name}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* MOBILE HAMBURGER — RIGHT SIDE */}
      <div className="mobile-only" style={{ marginLeft: "auto" }}>
        <MobileMenu />
      </div>
    </nav>
  );
}

/* --- Styles --- */

const linkStyle = {
  color: "white",
  textDecoration: "none",
  fontSize: "1.1rem",
  cursor: "pointer"
};

const menuWrapper = {
  position: "relative"
};

const megaPanel = {
  position: "absolute",
  top: "100%",
  left: 0,
  background: "white",
  color: "#222",
  padding: "1.5rem",
  borderRadius: "8px",
  boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
  minWidth: "500px",
  zIndex: 1000
};

const panelTitle = {
  marginBottom: "1rem",
  fontSize: "1.2rem",
  fontWeight: "bold"
};

const groupGrid = {
  display: "grid",
  gridTemplateColumns: "repeat(2, 1fr)",
  gap: "1rem"
};

const groupTitle = {
  fontWeight: "bold",
  marginBottom: "0.5rem"
};

const panelItem = {
  display: "block",
  textDecoration: "none",
  color: "#222",
  padding: "0.35rem 0",
  borderBottom: "1px solid #eee"
};

const supplierGrid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
  gap: "0.75rem"
};

const supplierItem = {
  display: "block",
  textDecoration: "none",
  color: "#222",
  padding: "0.35rem 0",
  borderBottom: "1px solid #eee"
};
