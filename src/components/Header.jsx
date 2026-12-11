import { Link, NavLink } from 'react-router-dom';

function Header() {
  return (
    <header className="header">
      <Link to="/" className="logo">Tea Time</Link>
      <nav className="nav">
        <NavLink to="/" end>Main</NavLink>
        <NavLink to="/catalog">Shop</NavLink>
      </nav>
    </header>
  );
}

export default Header;
