import './Logo.css';
import logoLight from '../../assets/Cookpal.svg';
import logoDark from '../../assets/Cookpal-dark.svg';

function Logo({ size = 'medium', variant = 'light' }) {
  const src = variant === 'dark' ? logoDark : logoLight;

  return <img src={src} alt="Cookpal" className={`logo-${size}`} />;
}

export default Logo;
