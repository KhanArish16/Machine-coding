import React, { useEffect, useMemo, useState } from "react";
import "./App.css";
import { useDebounce } from "./useDebounce";

function App() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(2000);
  const [sort, setSort] = useState("");
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);

  const debouncedSearch = useDebounce(search);
  const uniqueCats = ["all", ...new Set(products.map((p) => p.category))];

  useEffect(() => {
    fetch("https://dummyjson.com/products?limit=200")
      .then((res) => res.json())
      .then((data) => setProducts(data.products));
  }, []);

  useEffect(() => {
    setPage(1);
  }, [debouncedSearch, category, minPrice, maxPrice, sort]);

  const filteredProducts = useMemo(() => {
    setLoading(true);
    let result = [...products];

    if (debouncedSearch) {
      result = result.filter((p) =>
        [p.title, p.description, p.category].some((field) =>
          field.toLowerCase().includes(debouncedSearch.toLowerCase()),
        ),
      );
    }

    if (category !== "all") {
      result = result.filter((p) => p.category === category);
    }

    result = result.filter((p) => p.price >= minPrice && p.price <= maxPrice);

    if (sort === "alpha") result.sort((a, b) => a.title.localeCompare(b.title));
    if (sort === "low") result.sort((a, b) => a.price - b.price);
    if (sort === "high") result.sort((a, b) => b.price - a.price);

    setLoading(false);
    return result;
  }, [products, debouncedSearch, category, minPrice, maxPrice, sort]);

  const PageSize = 12;
  const totalPages = Math.ceil(filteredProducts.length / PageSize);
  const paginatedItems = filteredProducts.slice(
    (page - 1) * PageSize,
    page * PageSize,
  );

  return (
    <div className="container">
      <aside className="sidebar">
        <div className="filter-group">
          <label>Search</label>
          <div className="search-box">
            <input
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            {search && <button onClick={() => setSearch("")}>&times;</button>}
          </div>
        </div>

        <div className="filter-group">
          <label>Category</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {uniqueCats.map((c) => (
              <option key={c} value={c}>
                {c.toUpperCase()}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label>Price Range</label>
          <div className="price-inputs">
            <input
              type="number"
              placeholder="Min"
              onChange={(e) => setMinPrice(+e.target.value)}
            />
            <input
              type="number"
              placeholder="Max"
              onChange={(e) => setMaxPrice(+e.target.value)}
            />
          </div>
        </div>

        <div className="filter-group">
          <label>Sort By</label>
          <select onChange={(e) => setSort(e.target.value)}>
            <option value="default">Default</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
            <option value="alpha">A-Z</option>
          </select>
        </div>
      </aside>

      <main className="content">
        <header className="content-header">
          <p className="results-count">
            {loading
              ? "Filtering..."
              : `${filteredProducts.length} items found`}
          </p>

          <div className="pagination">
            <button
              className="pag-btn"
              disabled={page === 1}
              onClick={() => setPage((p) => p - 1)}
            >
              &larr; Previous
            </button>
            <span className="page-info">
              Page <strong>{page}</strong> of {totalPages || 1}
            </span>
            <button
              className="pag-btn"
              disabled={page >= totalPages}
              onClick={() => setPage((p) => p + 1)}
            >
              Next &rarr;
            </button>
          </div>
        </header>

        <div className="product-grid">
          {paginatedItems.map((p) => (
            <div key={p.id} className="card">
              <div className="image-wrapper">
                <img src={p.thumbnail} alt={p.title} />
              </div>
              <div className="card-info">
                <span className="cat-tag">{p.category}</span>
                <h4>{p.title}</h4>
                <p className="desc">{p.description}</p>
                <div className="card-footer">
                  <span className="price">₹{p.price}</span>
                  <button className="buy-btn">View</button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredProducts.length === 0 && !loading && (
          <div className="empty-state">
            No products found matching your criteria.
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
