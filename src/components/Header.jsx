import { Link, NavLink } from 'react-router-dom';
import { useSelector } from 'react-redux';

function Header() {
  const cartCount = useSelector((state) =>
    state.cart.items.reduce((sum, item) => sum + item.quantity, 0)
  );

  return (
    <header className="header">
      <Link to="/" className="logo">Tea Time</Link>

      <nav className="nav">
        <NavLink to="/" end>Main</NavLink>
        <NavLink to="/catalog">Shop</NavLink>
        <NavLink to="/cart">Cart {cartCount}</NavLink>
      </nav>
    </header>
  );
}

export default Header;