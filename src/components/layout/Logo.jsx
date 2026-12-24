import './Logo.css';
import logo from '../../assets/Cookpal.png'

function Logo({size = 'medium', variant = 'light'}){
  const src = variant === 'light' ? logo : logo; //till dark mode adds

  return <img src = {src} alt="Cookpal" className={`logo-${size}`}/>;

}

export default Logo;