import React from "react";
import { Link } from "react-router-dom";
import { FaShoppingCart, FaHeart, FaUser, FaSearch } from "react-icons/fa";

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm sticky-top">
      <div className="container-fluid">

        {/* Logo */}
        <Link className="navbar-brand fw-bold fs-3 text-primary" to="/">
          ShopOnline
        </Link>

        {/* Mobile Toggle */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">

          {/* Navigation Links */}
          <ul className="navbar-nav me-auto ms-4">
            <li className="nav-item">
              <Link className="nav-link fw-semibold" to="/">
                Home
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link fw-semibold" to="/products">
                Products
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link fw-semibold" to="/wishlist">
                Wishlist
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link fw-semibold" to="/cart">
                Cart
              </Link>
            </li>
          </ul>

          {/* Search */}
          <form className="d-flex me-3">
            <div className="input-group">
              <input
                type="search"
                className="form-control"
                placeholder="Search products..."
              />
              <button className="btn btn-primary" type="submit">
                <FaSearch />
              </button>
            </div>
          </form>

          {/* Icons */}
          <div className="d-flex align-items-center gap-3">

            <Link
              to="/wishlist"
              className="text-dark text-decoration-none fs-5"
            >
              <FaHeart />
            </Link>

            <Link
              to="/cart"
              className="text-dark text-decoration-none position-relative fs-5"
            >
              <FaShoppingCart />
              <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                0
              </span>
            </Link>

            <Link
              to="/login"
              className="btn btn-outline-primary"
            >
              <FaUser className="me-2" />
              Login
            </Link>

          </div>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;