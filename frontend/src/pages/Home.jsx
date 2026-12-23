import { useTranslation } from "react-i18next";
import Navbar from "../components/Navbar.jsx";
import "../styles/home.css";

const Home = () => {
  const { t } = useTranslation();

  return (
    <>
      <Navbar />
      <main className="home">
        <h1>{t("home.welcome")}</h1>
      </main>
    </>
  );
};

export default Home;
