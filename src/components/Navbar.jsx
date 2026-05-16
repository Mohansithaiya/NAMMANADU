import "./Navbar.css";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">

      <div className="nav-container">

        <div className="nav-logo">
          NAMMANADU
        </div>

        <div className="nav-center">
          <a href="#home">Home</a>
          <a href="#services">Services</a>
          <a href="#complaints">Complaints</a>
          <a href="#track">Track</a>
          <a href="#schemes">Schemes</a>
        </div>

        <div className="nav-right">
          <Link to="/login" className="login-btn">
            Citizen Login
          </Link>
        </div>

      </div>

    </nav>
  );
}

export default Navbar;