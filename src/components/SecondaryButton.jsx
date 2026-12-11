import { Link } from 'react-router-dom';

function SecondaryButton({ children, to, onClick, type = 'button' }) {
  if (to) {
    return <Link to={to} className="btn btn-outline">{children}</Link>;
  }
  return <button type={type} className="btn btn-outline" onClick={onClick}>{children}</button>;
}

export default SecondaryButton;