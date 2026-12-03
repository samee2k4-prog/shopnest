
import React from "react";
import { Minus, Plus, Trash2 } from "lucide-react";

function CartItem({ item, onUpdate, onRemove }) {
  return (
    <div className="cart-item">
      <img src={item.image} alt={item.name} />

      <div className="cart-item-info">
        <h3>{item.name}</h3>
        <p>₹{item.price}</p>

        <div className="quantity-control">
          <button onClick={() => onUpdate(item.id, item.quantity - 1)}>
            <Minus size={14} />
          </button>

          <span>{item.quantity}</span>

          <button onClick={() => onUpdate(item.id, item.quantity + 1)}>
            <Plus size={14} />
          </button>
        </div>
      </div>

      <div className="cart-item-end">
        <strong>₹{item.price * item.quantity}</strong>

        <button
          className="remove-button"
          onClick={() => onRemove(item.id)}
          aria-label={`Remove ${item.name}`}
        >
          <Trash2 size={18} />
        </button>
      </div>
    </div>
  );
}

export default CartItem;
