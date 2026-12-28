import { useTranslation } from "react-i18next";
import { GiSprout } from "react-icons/gi";
import LanguageSwitcher from "./LanguageSwitcher.jsx";
import ThemeToggle from "./ThemeToggle.jsx";
import "../styles/navbar.css";

const Navbar = () => {
  const { t } = useTranslation();

  return (
    <header className="nav">
      <a href="/" className="nav__brand">
        <GiSprout className="nav__icon" aria-hidden="true" />
        <span className="nav__name">HingaClaim</span>
        <span className="nav__badge">{t("navbar.badge")}</span>
      </a>
      <div className="nav__actions">
        <LanguageSwitcher />
        <ThemeToggle />
      </div>
    </header>
  );
};

export default Navbar;
