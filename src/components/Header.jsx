import React from "react";
import { Link, NavLink } from "react-router-dom";
import logo from "../assets/logo.png";

export default function Header() {
  return (
    <header>
      <div className="container">
        <Link className="site-logo" to="/">
          <img className="logo" src={logo} alt="Vanlife logo" />
        </Link>

        <nav>
          <NavLink
            className={({ isActive }) => (isActive ? "is-active" : null)}
            to="/host"
          >
            Host
          </NavLink>
          <NavLink
            className={({ isActive }) => (isActive ? "is-active" : null)}
            to="/about"
          >
            About
          </NavLink>
          <NavLink
            className={({ isActive }) => (isActive ? "is-active" : null)}
            to="/vans"
          >
            Vans
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
