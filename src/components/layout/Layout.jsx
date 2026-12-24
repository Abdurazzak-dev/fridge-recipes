import './Layout.css';
import Header from './Header';
import Footer from './Footer';

function Layout({ children, onSearch, categories }) {
  return (
    <div className="layout">
      <Header onSearch={onSearch} categories={categories}/>
      <main className="main-content">{children}</main>
      <Footer />
    </div>
  );
}

export default Layout;