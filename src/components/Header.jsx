import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header className="header">
      <div className="logo-section">
        <h2>OmiCheck</h2>
      </div>

      <div className="nav-section">
        <Link to="/profile">Profile</Link>
      </div>
    </header>
  );
};

export default Header;
