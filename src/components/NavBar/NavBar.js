import { Link } from 'react-router-dom';
import CartWidget from '../CartWidget/CartWidget';
import './NavBar.css';

const NavBar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          <h1>TechStore</h1>
        </Link>
        
        <ul className="navbar-menu">
          <li>
            <Link to="/" className="navbar-link">Inicio</Link>
          </li>
          <li>
            <Link to="/category/notebooks" className="navbar-link">Notebooks</Link>
          </li>
          <li>
            <Link to="/category/smartphones" className="navbar-link">Smartphones</Link>
          </li>
          <li>
            <Link to="/category/accesorios" className="navbar-link">Accesorios</Link>
          </li>
        </ul>

        <CartWidget />
      </div>
    </nav>
  );
};

export default NavBar;