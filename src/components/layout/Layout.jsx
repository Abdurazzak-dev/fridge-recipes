import './Layout.css';
import Header from './Header';
import Footer from './Footer';

function Layout({ children, onSearch }) {
  return (
    <div className="layout">
      <Header onSearch={onSearch} />
      <main className="main-content">{children}</main>
      <Footer />
    </div>
  );
}

export default Layout;