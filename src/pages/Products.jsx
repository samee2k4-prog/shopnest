
import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { getProducts } from "../api/productApi";

import ProductGrid from "../components/ProductGrid";
import CategoryFilter from "../components/CategoryFilter";
import Loading from "../components/Loading";

function Products() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [searchParams] = useSearchParams();

  useEffect(() => {
    const category = searchParams.get("category");
    if (category) setSelectedCategory(category);
  }, [searchParams]);

  useEffect(() => {
    getProducts()
      .then((data) => setProducts(data))
      .catch(() => setError("Unable to load products."))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    let result = [...products];

    if (selectedCategory !== "All") {
      result = result.filter(
        (product) => product.category === selectedCategory
      );
    }

    if (search.trim()) {
      result = result.filter((product) =>
        product.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    setFilteredProducts(result);
  }, [products, selectedCategory, search]);

  return (
    <section className="section container products-page">
      <div className="section-heading">
        <p className="eyebrow">EXPLORE SHOPNEST</p>
        <h1>Our <em>delicious</em> collection</h1>
        <p>Find something you'll love.</p>
      </div>

      <input
        className="search-input"
        type="search"
        placeholder="Search for your favourite food..."
        value={search}
        onChange={(event) => setSearch(event.target.value)}
      />

      <CategoryFilter
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
      />

      {loading && <Loading />}
      {error && <p className="error-message">{error}</p>}

      {!loading && !error && (
        <ProductGrid products={filteredProducts} />
      )}
    </section>
  );
}

export default Products;
