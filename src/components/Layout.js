import { Link } from "react-router-dom";

export default function Layout({ children }) {
  return (
    <div>
      {/* Menu Bar */}
      <nav style={{ padding: "10px", background: "#eee" }}>
        <h1>PEA-513080</h1>
        <Link to="/product" style={{ marginRight: "15px" }}>Product</Link>
        <Link to="/user" style={{ marginRight: "15px" }}>User</Link>
        <Link to="/favorite" style={{ marginRight: "15px" }}>Favorite</Link>
        <Link to="/about" style={{ marginRight: "15px" }}>About</Link>
        <Link to="/test" style={{ marginRight: "15px" }}>Test</Link>
      </nav>

      {/* Page Content */}
      <main style={{ padding: "20px" }}>
        {children}
      </main>
    </div>
  );
}