import { GiPlantRoots } from "react-icons/gi";
import LanguageSwitcher from "./LanguageSwitcher.jsx";
import ThemeToggle from "./ThemeToggle.jsx";
import "../styles/navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <GiPlantRoots className="navbar-icon" />
        <span>HingaClaim</span>
      </div>
      <div className="navbar-actions">
        <LanguageSwitcher />
        <ThemeToggle />
      </div>
    </nav>
  );
};

export default Navbar;
