import "./Header.css";
import { useState } from "react";
import Logo from "./Logo";
import NavLinks from "./NavLinks";
import { Link } from "react-router-dom";
import SearchBar from "../search/SearchBar";
import MenuButton from "./MenuButton";
import { useTheme } from "../../context/ThemeContext";
import moonIcon from "../../assets/moon.svg";
import sunIcon from "../../assets/sun.svg";
import { useAuth } from "../../context/AuthContext";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const { user } = useAuth();

  return (
    <header className="site-header" id="home">
      <div className="header-brand">
        <MenuButton
          isOpen={menuOpen}
          onToggle={() => setMenuOpen((open) => !open)}
        />
        <Link className="brand-link" to="/" aria-label="Cookpal home">
          <Logo size="medium" variant={theme} />
        </Link>
      </div>
      <SearchBar />
      <div className={`header-navigation${menuOpen ? " is-open" : ""}`}>
        <NavLinks onNavigate={() => setMenuOpen(false)} />
        <button
          type="button"
          className="theme-toggle"
          onClick={toggleTheme}
          aria-label={
            theme === "light" ? "Switch to dark theme" : "Switch to light theme"
          }
        >
          <img src={theme === "light" ? moonIcon : sunIcon} alt="" />
        </button>
        {user && (
          <Link
            className="profile-button"
            to="/profile"
            aria-label="Your profile"
          >
            <span className="profile-avatar">
              {user.photo ? (
                <img src={user.photo} alt="" />
              ) : (
                user.name[0].toUpperCase()
              )}
            </span>
          </Link>
        )}
      </div>
    </header>
  );
}
