import { Link } from 'react-router-dom';

function PrimaryButton({ children, to, onClick, type = 'button' }) {
  if (to) {
    return <Link to={to} className="btn btn-green">{children}</Link>;
  }
  return <button type={type} className="btn btn-green" onClick={onClick}>{children}</button>;
}

export default PrimaryButton;