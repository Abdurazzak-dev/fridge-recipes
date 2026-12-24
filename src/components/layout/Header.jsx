import './Header.css';
import { useState } from 'react';
import Logo from './Logo';
import NavLinks from './NavLinks';
import SearchBar from '../search/SearchBar';
import MenuButton from './MenuButton'

function Header({ onSearch, categories}) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header" id="home">
      <div className="header-brand">
        <MenuButton isOpen={menuOpen} onToggle={() => setMenuOpen((open) => !open)} />
        <a className="brand-link" href="#home" aria-label="Cookpal home">
          <Logo size='medium' variant='light'/>
        </a>
      </div>
      <SearchBar onSearch={onSearch} categories={categories}/>
      <div className={`header-navigation${menuOpen ? ' is-open' : ''}`}>
        <NavLinks onNavigate={() => setMenuOpen(false)} />
        <button className="profile-button" type="button" aria-label="Your profile">
          <span className="profile-avatar">M</span>
        </button>
      </div>
    </header>
  );
}

export default Header;