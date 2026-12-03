
import React from "react";
import { Link } from "react-router-dom";

import { useCart } from "../context/CartContext";
import CartItem from "../components/CartItem";

function Cart() {
  const {
    cartItems,
    subtotal,
    updateQuantity,
    removeFromCart,
    clearCart
  } = useCart();

  const tax = subtotal * 0.05;
  const total = subtotal + tax;

  if (cartItems.length === 0) {
    return (
      <section className="container section empty-cart">
        <h1>Your cart is waiting!</h1>
        <p>You haven't added anything delicious yet.</p>
        <Link to="/products" className="button button-primary">
          Explore products
        </Link>
      </section>
    );
  }

  return (
    <section className="container section cart-page">
      <div className="section-heading">
        <p className="eyebrow">YOUR SHOPPING BAG</p>
        <h1>Your <em>cart.</em></h1>
      </div>

      <div className="cart-layout">
        <div className="cart-list">
          {cartItems.map((item) => (
            <CartItem
              key={item.id}
              item={item}
              onUpdate={updateQuantity}
              onRemove={removeFromCart}
            />
          ))}

          <button className="text-button" onClick={clearCart}>
            Clear cart
          </button>
        </div>

        <div className="order-summary">
          <h2>Order summary</h2>

          <div>
            <span>Subtotal</span>
            <strong>₹{subtotal.toFixed(2)}</strong>
          </div>

          <div>
            <span>Estimated tax (5%)</span>
            <strong>₹{tax.toFixed(2)}</strong>
          </div>

          <hr />

          <div className="total-row">
            <span>Total</span>
            <strong>₹{total.toFixed(2)}</strong>
          </div>

          <button
            className="button button-primary checkout-button"
            onClick={() => alert("Checkout is a demo feature.")}
          >
            Continue to checkout
          </button>

          <Link to="/products" className="continue-shopping">
            Continue shopping
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Cart;
