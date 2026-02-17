import { Outlet } from "react-router-dom";
import MegaMenu from "./MegaMenu";
import Footer from "./Footer";

export default function Layout() {
  return (
    <>
      <MegaMenu />

      <div id="page-content">
        <main style={{ paddingTop: "1rem" }}>
          <Outlet />
        </main>
		 <Footer />
      </div>
    </>
  );
}





