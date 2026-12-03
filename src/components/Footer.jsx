
import React from "react";
import { Link } from "react-router-dom";
import { Instagram, Facebook, Mail } from "lucide-react";

function Footer() {
  return (
    <>
      <section className="newsletter">
        <div className="container newsletter-inner">
          <div>
            <p className="eyebrow light">A LITTLE GOODNESS IN YOUR INBOX</p>
            <h2>Get the good stuff.</h2>
            <p>New flavours, special treats and exclusive offers.</p>
          </div>

          <form
            className="newsletter-form"
            onSubmit={(event) => {
              event.preventDefault();
              alert("Thank you for joining ShopNest!");
            }}
          >
            <input type="email" placeholder="Enter your email" required />
            <button type="submit">Join the club</button>
          </form>
        </div>
      </section>

      <footer className="footer">
        <div className="container footer-grid">
          <div className="footer-brand">
            <Link to="/" className="brand">
              <span className="brand-script">shopnest</span>
              <span className="brand-caption">FRESHLY MADE WITH LOVE</span>
            </Link>
            <p>Little bites. Big happy moments.</p>
          </div>

          <div>
            <h4>SHOP</h4>
            <Link to="/products">All Products</Link>
            <Link to="/products?category=Brownie">Brownies</Link>
            <Link to="/products?category=Waffles">Waffles</Link>
            <Link to="/cart">Shopping Cart</Link>
          </div>

          <div>
            <h4>INFORMATION</h4>
            <Link to="/">Our Story</Link>
            <Link to="/contact">Contact Us</Link>
            <Link to="/products">Our Menu</Link>
          </div>

          <div>
            <h4>LET'S BE SOCIAL</h4>
            <div className="social-links">
              <a href="https://instagram.com" aria-label="Instagram">
                <Instagram />
              </a>
              <a href="https://facebook.com" aria-label="Facebook">
                <Facebook />
              </a>
              <a href="mailto:hello@shopnest.example" aria-label="Email">
                <Mail />
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 ShopNest. All rights reserved.</p>
          <p>Made with love for food lovers.</p>
        </div>
      </footer>
    </>
  );
}

export default Footer;
