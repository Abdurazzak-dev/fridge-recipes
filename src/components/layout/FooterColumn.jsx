import './FooterColumn.css';
import { Link } from 'react-router-dom';

export default function FooterColumn({ title, links }) {
  return (
    <div className="footer-column">
      <h2>{title}</h2>
      <ul>
        {links.map((link) => (
          <li key={link.label}>
            <Link to={link.to}>{link.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
