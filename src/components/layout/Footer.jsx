import './Footer.css';
import FooterColumn from './FooterColumn';
import Logo from './Logo';
import NewsletterForm from './NewsletterForm';
import SocialLinks from './SocialLinks';
import { useTheme } from '../../context/ThemeContext';

const companyLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Explore', href: '#recipes' },
  { label: 'Team', href: '#footer' },
  { label: 'About us', href: '#footer' },
];

const resourceLinks = [
  { label: 'Blog', href: '#footer' },
  { label: 'User cases', href: '#footer' },
  { label: 'Testimonials', href: '#footer' },
  { label: 'Insights', href: '#footer' },
];

function Footer() {
  const { theme } = useTheme();

  return (
    <footer className="site-footer" id="footer">
      <div className="footer-main">
        <div className="footer-about">
          <a className="brand-link" href="#home" aria-label="Cookpal home">
            <Logo variant={theme} />
          </a>
          <p>
            Cookpal is a recipe website with a wide variety of delicious recipes,
            easy-to-use search functions, and a community of cooks to inspire you.
          </p>
        </div>
        <FooterColumn title="Company" links={companyLinks} />
        <FooterColumn title="Resources" links={resourceLinks} />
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