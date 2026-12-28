import { useTranslation } from "react-i18next";
import { FiMoon, FiSun } from "react-icons/fi";
import useTheme from "../hooks/useTheme.js";
import "../styles/chip.css";
import "../styles/themeToggle.css";

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();
  const { t } = useTranslation();
  const isDark = theme === "dark";
  const label = isDark ? t("theme.light") : t("theme.dark");

  return (
    <button
      type="button"
      className="chip theme-toggle"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
    >
      {isDark ? <FiSun aria-hidden="true" /> : <FiMoon aria-hidden="true" />}
    </button>
  );
};

export default ThemeToggle;
