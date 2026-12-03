
import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ShoppingBag, ArrowLeft } from "lucide-react";

import { getProducts } from "../api/productApi";
import { useCart } from "../context/CartContext";
import Loading from "../components/Loading";

function ProductDetail() {
  const { id } = useParams();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getProducts()
      .then((data) => {
        const selected = data.find(
          (item) => String(item.id) === String(id)
        );

        if (!selected) {
          setError("Product not found.");
        } else {
          setProduct(selected);
        }
      })
      .catch(() => setError("Unable to load product details."))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <Loading />;

  if (error) {
    return (
      <section className="container section">
        <p>{error}</p>
        <Link to="/products">Back to products</Link>
      </section>
    );
  }

  return (
    <section className="container section detail-page">
      <Link to="/products" className="back-link">
        <ArrowLeft size={17} /> Back to products
      </Link>

      <div className="detail-grid">
        <div className="detail-image">
          <img src={product.image} alt={product.name} />
        </div>

        <div className="detail-info">
          <p className="eyebrow">{product.category}</p>
          <h1>{product.name}</h1>
          <h2>₹{product.price}</h2>

          <p>{product.description}</p>

          <p className="stock-status">Available to order</p>

          <button
            className="button button-primary"
            onClick={() => addToCart(product)}
          >
            <ShoppingBag size={18} /> Add to cart
          </button>
        </div>
      </div>
    </section>
  );
}

export default ProductDetail;
