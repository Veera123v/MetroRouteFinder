import { Link } from "react-router-dom";

export default function Navbar() {
  const nav = {
    background: "#0a3d62",
    color: "white",
    padding: "14px 25px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  };

  const links = {
    display: "flex",
    gap: "20px",
  };

  const linkStyle = {
    color: "white",
    textDecoration: "none",
    fontSize: "17px",
    fontWeight: "bold",
  };

  return (
    <nav style={nav}>
      <h2 style={{ margin: 0 }}>Metro Finder</h2>

      <div style={links}>
        <Link style={linkStyle} to="/">Route</Link>
        <Link style={linkStyle} to="/stations">Stations</Link>
        <Link style={linkStyle} to="/lines">Lines</Link>
      </div>
    </nav>
  );
}
