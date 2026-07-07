import React from "react";
import {
  Link,
  Route,
  Routes,
  useNavigate,
} from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import Search from "./Search";
import "../../App.css";

import { logout } from "../../redux/actions/userActions";

const Header = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { isAuthenticated, user } = useSelector(
    (state) => state.user
  );

  const { cartItems } = useSelector(
    (state) => state.cart
  );

  const logoutHandler = async () => {
    await dispatch(logout());
    navigate("/users/login");
  };

  return (
    <nav className="navbar row sticky-top">
      {/* Logo */}
      <div className="col-12 col-md-3">
        <Link to="/">
          <img
            src="/images/logo.webp"
            alt="logo"
            className="logo"
          />
        </Link>
      </div>

      {/* Search */}
      <div className="col-12 col-md-6 mt-2 mt-md-0">
        <Routes>
          <Route path="/" element={<Search />} />
          <Route
            path="/eats/stores/search/:keyword"
            element={<Search />}
          />
        </Routes>
      </div>

      {/* Right Side */}
      <div className="col-12 col-md-3 mt-4 mt-md-0 d-flex justify-content-center align-items-center">

        {/* Cart */}
        <Link
          to="/cart"
          style={{
            textDecoration: "none",
            color: "white",
          }}
        >
          <span id="cart">
            Cart
          </span>

          <span
            className="ml-1"
            id="cart_count"
          >
            {cartItems
              ? cartItems.reduce(
                  (total, item) =>
                    total + (item.quantity || 1),
                  0
                )
              : 0}
          </span>
        </Link>

        {/* Logged In */}
        {isAuthenticated ? (
          <div className="dropdown ms-4">

            <div
              className="d-flex align-items-center"
              role="button"
              id="userDropdown"
              data-bs-toggle="dropdown"
              aria-expanded="false"
              style={{ cursor: "pointer" }}
            >
              <span
                style={{
                  color: "#fff",
                  fontWeight: "600",
                  marginRight: "10px",
                }}
              >
                {user?.name || "User"}
              </span>

              <img
                src={
                  user?.avatar?.url ||
                  "/images/images.png"
                }
                alt="avatar"
                width="45"
                height="45"
                className="rounded-circle"
                style={{
                  objectFit: "cover",
                }}
              />
            </div>

            <ul
              className="dropdown-menu dropdown-menu-end"
              aria-labelledby="userDropdown"
            >
              <li>
                <h6 className="dropdown-header">
                  Hello, {user?.name}
                </h6>
              </li>

              <li>
                <Link
                  className="dropdown-item"
                  to="/users/me"
                >
                  👤 My Profile
                </Link>
              </li>

              <li>
                <Link
                  className="dropdown-item"
                  to="/users/me/update"
                >
                  ✏️ Edit Profile
                </Link>
              </li>

              <li>
                <Link
                  className="dropdown-item"
                  to="/eats/orders/me/myOrders"
                >
                  📦 My Orders
                </Link>
              </li>

              <li>
                <hr className="dropdown-divider" />
              </li>

              <li>
                <button
                  className="dropdown-item text-danger"
                  onClick={logoutHandler}
                >
                  🚪 Logout
                </button>
              </li>
            </ul>
          </div>
        ) : (
          <Link
            to="/users/login"
            className="material-symbols-outlined web_logo"
          >
            account_circle
          </Link>
        )}
      </div>
    </nav>
  );
};

export default Header;