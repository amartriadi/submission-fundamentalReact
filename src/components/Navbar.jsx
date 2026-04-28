import { useContext } from "react";
import { AuthContext } from "../contexts/AuthContext";
import { ThemeContext } from "../contexts/ThemeContext";
import { LocaleContext } from "../contexts/LocaleContext";
import { FiGlobe, FiLogOut, FiMoon, FiSun } from "react-icons/fi";

export default function Navbar() {
  const { logout } = useContext(AuthContext);
  const { toggleTheme } = useContext(ThemeContext);
  const { toggleLocale } = useContext(LocaleContext);

  return (
    <nav style={{ marginBottom: "20px" }} className="navigasi">
      <button onClick={toggleTheme}>
        <FiMoon />
      </button>
      <button onClick={toggleLocale}>
        <FiGlobe />
      </button>
      <button onClick={logout}>
        <FiLogOut />
      </button>
    </nav>
  );
}
