import './Footer.css';
import FooterColumn from './FooterColumn';
import Logo from './Logo';
import NewsletterForm from './NewsletterForm';
import SocialLinks from './SocialLinks';
import { useTheme } from '../../context/ThemeContext';
import { Link } from 'react-router-dom';

const recipeLinks = [
  { label: 'Home', to: '/' },
  { label: 'All recipes', to: '/recipes' },
  { label: 'Top rated', to: '/recipes?sort=rating' },
  { label: 'Desserts', to: '/recipes?category=Dessert' },
];

const accountLinks = [
  { label: 'Favorites', to: '/favorites' },
  { label: 'Profile', to: '/profile' },
  { label: 'Log in', to: '/login' },
  { label: 'Sign up', to: '/register' },
];

function Footer() {
  const { theme } = useTheme();

  return (
    <footer className="site-footer" id="footer">
      <div className="footer-main">
        <div className="footer-about">
          <Link className="brand-link" to="/" aria-label="Cookpal home">
            <Logo variant={theme} />
          </Link>
          <p>
            Cookpal is a recipe website with a wide variety of delicious recipes,
            easy-to-use search functions, and a community of cooks to inspire you.
          </p>
        </div>
        <FooterColumn title="Recipes" links={recipeLinks} />
        <FooterColumn title="Account" links={accountLinks} />
        <NewsletterForm />
      </div>
      <div className="footer-bottom">
        <span>© 2026 Cookpal. Made for good food.</span>
        <SocialLinks />
      </div>
    </footer>
  );
}

export default Footer;