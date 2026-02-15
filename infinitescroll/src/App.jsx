import { useEffect, useState, useCallback } from "react";
import "./App.css";

function App() {
  const [products, setProducts] = useState([]);
  const [skip, setSkip] = useState(0);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  const limit = 40;

  const fetchData = useCallback(async () => {
    if (loading || !hasMore) return;

    setLoading(true);

    try {
      const resp = await fetch(
        `https://dummyjson.com/products?limit=${limit}&skip=${skip}`,
      );

      const result = await resp.json();

      setProducts((prev) => [...prev, ...result.products]);

      // Stop if no more products
      if (result.products.length < limit) {
        setHasMore(false);
      }
    } catch (e) {
      console.log("Error-", e);
    } finally {
      setLoading(false);
    }
  }, [skip, loading, hasMore]);

  useEffect(() => {
    fetchData();
  }, [skip]);

  useEffect(() => {
    const handleScroll = () => {
      const { scrollTop, clientHeight, scrollHeight } =
        document.documentElement;

      const isBottom = scrollTop + clientHeight >= scrollHeight - 20;

      if (isBottom && !loading && hasMore) {
        setSkip((prev) => prev + limit);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [loading, hasMore]);

  return (
    <div className="container">
      <ul>
        {products.map((item) => (
          <li key={item.id}>
            {item.id} - {item.title}
          </li>
        ))}
      </ul>

      {loading && (
        <div className="loading">Loading next {limit} products...</div>
      )}

      {!hasMore && <div className="loading">No more products to load.</div>}
    </div>
  );
}

export default App;
