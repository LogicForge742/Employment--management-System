import { NavLink } from 'react-router-dom';

import "./NavBar.css";

const NavBar = () => {

  return (
    <nav className="navbar">
      <NavLink to="/" className="navbar-link">
        Home
      </NavLink>
      <NavLink to="/employees" className="navbar-link">
        Employees
      </NavLink>
    </nav>
  );
};

export default NavBar;