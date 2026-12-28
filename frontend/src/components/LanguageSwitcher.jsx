import { useTranslation } from "react-i18next";
import "../styles/chip.css";
import "../styles/languageSwitcher.css";

const LANGUAGES = [
  { code: "rw", label: "RW", name: "Kinyarwanda" },
  { code: "en", label: "EN", name: "English" },
];

const LanguageSwitcher = () => {
  const { i18n } = useTranslation();

  const changeLanguage = (code) => {
    i18n.changeLanguage(code);
    localStorage.setItem("lang", code);
  };

  return (
    <div className="chip lang-switcher" role="group" aria-label="Language / Ururimi">
      {LANGUAGES.map(({ code, label, name }) => (
        <button
          key={code}
          type="button"
          lang={code}
          aria-label={name}
          aria-pressed={i18n.language === code}
          onClick={() => changeLanguage(code)}
        >
          {label}
        </button>
      ))}
    </div>
  );
};

export default LanguageSwitcher;
