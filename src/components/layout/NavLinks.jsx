import './NavLinks.css';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const links = [
  { label: 'Home', to: '/' },
  { label: 'Explore', to: '/recipes' },
  { label: 'Favorites', to: '/favorites'},
];

export default function NavLinks({ onNavigate }) {
  const { user } = useAuth();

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
      {!user && (
        <NavLink className="nav-login" to="/login" onClick={onNavigate}>
          Log in
        </NavLink>
      )}
    </nav>
  );
}
