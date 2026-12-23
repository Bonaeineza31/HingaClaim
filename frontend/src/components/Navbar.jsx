import { GiPlantRoots } from "react-icons/gi";
import "../styles/navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <GiPlantRoots className="navbar-icon" />
        <span>HingaClaim</span>
      </div>
    </nav>
  );
};

export default Navbar;
