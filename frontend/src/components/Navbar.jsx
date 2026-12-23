import { GiPlantRoots } from "react-icons/gi";
import LanguageSwitcher from "./LanguageSwitcher.jsx";
import "../styles/navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <GiPlantRoots className="navbar-icon" />
        <span>HingaClaim</span>
      </div>
      <LanguageSwitcher />
    </nav>
  );
};

export default Navbar;
