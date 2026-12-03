
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Heart, Leaf, Truck, PackageCheck, Utensils } from "lucide-react";

import { getProducts } from "../api/productApi";
import ProductGrid from "../components/ProductGrid";
import Loading from "../components/Loading";

const categories = [
  {
    name: "Brownie",
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=700"
  },
  {
    name: "Waffles",
    image: "https://images.unsplash.com/photo-1562376552-0d160a2f238d?w=700"
  },
  {
    name: "Cookie Pie",
    image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=700"
  },
  {
    name: "Mojito",
    image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=700"
  },
  {
    name: "Chicken Nuggets",
    image: "https://images.unsplash.com/photo-1562967914-608f82629710?w=700"
  },
  {
    name: "Burger",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=700"
  }
];

function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getProducts()
      .then((data) => setProducts(data.slice(0, 4)))
      .catch(() => setError("Unable to load products. Please try again."))
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <section className="hero">
        <div className="container hero-content">
          <div className="hero-copy">
            <p className="eyebrow">MADE FRESH WITH LOVE ♥</p>
            <h1>
              Little bites.
              <br />
              <em>Big</em> happy
              <br />
              moments.
            </h1>

            <div className="hero-rule"></div>

            <p>
              Sweet treats, savoury favourites and refreshing drinks.
              Discover your next delicious moment at ShopNest.
            </p>

            <div className="hero-actions">
              <Link to="/products" className="button button-primary">
                Shop now <ArrowRight size={16} />
              </Link>
              <a href="#categories" className="button button-outline">
                Explore flavours
              </a>
            </div>
          </div>

          <div className="hero-sticker">
            <Heart fill="currentColor" />
            <span>Freshly made<br />just for you</span>
          </div>
        </div>
      </section>

      <section className="promise-strip">
        <div className="container promise-grid">
          <div><Heart /><h3>Made with love</h3><p>Care in every bite.</p></div>
          <div><Leaf /><h3>Quality ingredients</h3><p>Fresh flavours.</p></div>
          <div><Utensils /><h3>Handcrafted</h3><p>Made to enjoy.</p></div>
          <div><PackageCheck /><h3>Packed with care</h3><p>Every order matters.</p></div>
          <div><Truck /><h3>Easy delivery</h3><p>At your doorstep.</p></div>
        </div>
      </section>

      <section className="section container" id="categories">
        <div className="section-heading">
          <p className="eyebrow">SHOP OUR COLLECTION</p>
          <h2>Find your kind of <em>delicious.</em></h2>
          <p>Something special for every craving.</p>
        </div>

        <div className="category-showcase">
          {categories.map((category) => (
            <Link
              to={`/products?category=${encodeURIComponent(category.name)}`}
              className="category-tile"
              key={category.name}
            >
              <img src={category.image} alt={category.name} loading="lazy" />
              <span>{category.name}</span>
              <small>Shop now <ArrowRight size={12} /></small>
            </Link>
          ))}
        </div>
      </section>

      <section className="story-section">
        <div className="story-photo">
          <img
            src="https://images.unsplash.com/photo-1551024506-0cc464fe5b83?w=1200"
            alt="Delicious desserts"
            loading="lazy"
          />
        </div>

        <div className="story-copy">
          <p className="eyebrow">OUR STORY</p>
          <h2>More than food.<br />It's <em>connection.</em></h2>
          <div className="hero-rule"></div>
          <p>
            ShopNest brings together sweet treats, savoury snacks and
            refreshing drinks. We believe every little bite can create
            a happy moment.
          </p>
          <Link to="/contact" className="button button-primary">
            Get in touch
          </Link>
        </div>
      </section>

      <section className="section container">
        <div className="section-heading">
          <p className="eyebrow">CUSTOMER FAVOURITES</p>
          <h2>Most loved <em>flavours.</em></h2>
        </div>

        {loading && <Loading />}
        {error && <p className="error-message">{error}</p>}
        {!loading && !error && <ProductGrid products={products} />}

        <div className="center-action">
          <Link to="/products" className="button button-outline">
            View all products
          </Link>
        </div>
      </section>

      <section className="reviews-section">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">PEOPLE ARE TALKING</p>
            <h2>Happy customers, <em>happy moments.</em></h2>
          </div>

          <div className="review-grid">
            <article>
              <div className="stars">★★★★★</div>
              <p>"The brownies were absolutely delicious!"</p>
              <b>— Priya</b>
            </article>
            <article>
              <div className="stars">★★★★★</div>
              <p>"Loved the packaging and amazing flavours."</p>
              <b>— Aanya</b>
            </article>
            <article>
              <div className="stars">★★★★★</div>
              <p>"My favourite place for quick food cravings."</p>
              <b>— Karthik</b>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
