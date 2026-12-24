import './SocialLinks.css';
import facebookIcon from '../../assets/Facebook.svg';
import instagramIcon from '../../assets/Instagram.svg';
import twitterIcon from '../../assets/Twitter.svg';
import linkedinIcon from '../../assets/Footer/Desktop/Linkedin.svg';

const socialLinks = [
  { label: 'Instagram', href: 'https://instagram.com/', icon: instagramIcon },
  { label: 'Twitter', href: 'https://twitter.com/', icon: twitterIcon },
  { label: 'LinkedIn', href: 'https://linkedin.com/', icon: linkedinIcon },
  { label: 'Facebook', href: 'https://facebook.com/', icon: facebookIcon },
];

export default function SocialLinks() {
  return (
    <nav className="social-links" aria-label="Social media">
      {socialLinks.map((link) => (
        <a key={link.label} href={link.href} aria-label={link.label} target="_blank" rel="noreferrer">
          <img src={link.icon} alt="" />
        </a>
      ))}
    </nav>
  );
}
