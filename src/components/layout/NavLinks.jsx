import './NavLinks.css';
const links = [
  { label: 'Home', href: '#home' },
  { label: 'Explore', href: '#recipes' },
  { label: 'Help', href: '#footer' },
];

export default function NavLinks({ onNavigate }) {
  return (
    <nav className="main-nav" aria-label="Main navigation">
      {links.map((link, index) => (
        <a
          className={index === 0 ? 'is-active' : undefined}
          href={link.href}
          key={link.label}
          onClick={onNavigate}
        >
          {link.label}
        </a>
      ))}
    </nav>
  );
}
