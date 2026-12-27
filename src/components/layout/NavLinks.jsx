import './NavLinks.css';
import { NavLink } from 'react-router-dom';

const links = [
  { label: 'Home', to: '/' },
  { label: 'Explore', to: '/recipes' },
  { label: 'Favorites', to: '/favorites'},
  { label: 'Sign up', to: '/register' }
];

export default function NavLinks({ onNavigate }) {
  return (
    <nav className="main-nav" aria-label="Main navigation">
      {links.map((link) => (
        <NavLink
          to={link.to}
          key={link.label}
          onClick={onNavigate}
        >
          {link.label}
        </NavLink>
      ))}
    </nav>
  );
}
