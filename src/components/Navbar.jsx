
import React from "react";
import { Link, NavLink } from "react-router-dom";
import { ShoppingBag, Heart, Menu } from "lucide-react";
import { useCart } from "../context/CartContext";

function Navbar() {
  const { cartCount } = useCart();

  return (
    <header className="navbar">
      <div className="container nav-inner">
        <Link to="/" className="brand">
          <span className="brand-script">shopnest</span>
          <span className="brand-caption">FRESHLY MADE WITH LOVE</span>
        </Link>

        <nav className="nav-links">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/products">Shop</NavLink>
          <a href="/products?category=Brownie">Brownies</a>
          <a href="/products?category=Waffles">Waffles</a>
          <NavLink to="/contact">Contact</NavLink>
        </nav>

        <div className="nav-actions">
          <Link to="/products" aria-label="Browse products">
            <Heart size={20} />
          </Link>

          <Link to="/cart" className="cart-link" aria-label="Shopping cart">
            <ShoppingBag size={21} />
            <span className="cart-count">{cartCount}</span>
          </Link>

          <Link to="/products" className="mobile-menu" aria-label="Menu">
            <Menu size={23} />
          </Link>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
