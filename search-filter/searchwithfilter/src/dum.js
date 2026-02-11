// import React from "react";
// import { useEffect, useMemo, useState } from "react";
// import { useDebounce } from "./useDebounce";

// function App() {
//   const [products, setProducts] = useState([]);
//   const [search, setSearch] = useState("");
//   const [category, setCategory] = useState("all");
//   const [sort, setSort] = useState("");
//   const [minPrice, setMinPrice] = useState(0);
//   const [maxPrice, setMaxPrice] = useState(2000);
//   const [page, setPage] = useState(1);
//   const [loading, setLoading] = useState(false);

//   const debouncedSearch = useDebounce(search);

//   // Fetch products
//   useEffect(() => {
//     fetch("https://dummyjson.com/products?limit=100")
//       .then((res) => res.json())
//       .then((data) => setProducts(data.products));
//   }, []);

//   // Save search history
//   useEffect(() => {
//     if (search) {
//       const history = JSON.parse(localStorage.getItem("history")) || [];
//       localStorage.setItem(
//         "history",
//         JSON.stringify([...new Set([search, ...history])]),
//       );
//     }
//   }, [search]);

//   // URL sync
//   useEffect(() => {
//     const params = new URLSearchParams({
//       q: search,
//       category,
//       min: minPrice,
//       max: maxPrice,
//       sort,
//     });
//     window.history.replaceState(null, "", `?${params}`);
//   }, [search, category, minPrice, maxPrice, sort]);

//   const filteredProducts = useMemo(() => {
//     setLoading(true);

//     let result = [...products];

//     // 🔍 Multi-field search
//     if (debouncedSearch) {
//       result = result.filter((p) =>
//         [p.title, p.category, p.description].some((field) =>
//           field.toLowerCase().includes(debouncedSearch.toLowerCase()),
//         ),
//       );
//     }

//     // 📂 Category filter
//     if (category !== "all") {
//       result = result.filter((p) => p.category === category);
//     }

//     // 💰 Price range
//     result = result.filter((p) => p.price >= minPrice && p.price <= maxPrice);

//     // 🔃 Sort
//     if (sort === "az") result.sort((a, b) => a.title.localeCompare(b.title));
//     if (sort === "price-desc") result.sort((a, b) => b.price - a.price);

//     setLoading(false);
//     return result;
//   }, [products, debouncedSearch, category, minPrice, maxPrice, sort]);

//   // Pagination
//   const PAGE_SIZE = 10;
//   const paginated = filteredProducts.slice(
//     (page - 1) * PAGE_SIZE,
//     page * PAGE_SIZE,
//   );

//   return (
//     <div>
//       <h2>Products</h2>

//       {/* Search */}
//       <input
//         placeholder="Search products..."
//         value={search}
//         onChange={(e) => setSearch(e.target.value)}
//       />
//       {search && <button onClick={() => setSearch("")}>Clear</button>}

//       {/* Filters */}
//       <select onChange={(e) => setCategory(e.target.value)}>
//         <option value="all">All Categories</option>
//         {[...new Set(products.map((p) => p.category))].map((c) => (
//           <option key={c}>{c}</option>
//         ))}
//       </select>

//       <input
//         type="number"
//         placeholder="Min Price"
//         onChange={(e) => setMinPrice(+e.target.value)}
//       />
//       <input
//         type="number"
//         placeholder="Max Price"
//         onChange={(e) => setMaxPrice(+e.target.value)}
//       />

//       <select onChange={(e) => setSort(e.target.value)}>
//         <option value="">Sort</option>
//         <option value="az">A–Z</option>
//         <option value="price-desc">Price High → Low</option>
//       </select>

//       <p>{filteredProducts.length} items found</p>

//       {loading && <p>Filtering...</p>}

//       {!loading && paginated.length === 0 && (
//         <p>No results found. Try adjusting search or filters.</p>
//       )}

//       {/* Cards */}
//       <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)" }}>
//         {paginated.map((p) => (
//           <div key={p.id}>
//             <img src={p.thumbnail} alt={p.title} width="150" />
//             <h4>{p.title}</h4>
//             <p>{p.description}</p>
//             <p>₹{p.price}</p>
//           </div>
//         ))}
//       </div>

//       {/* Pagination */}
//       <button disabled={page === 1} onClick={() => setPage((p) => p - 1)}>
//         Prev
//       </button>
//       <button onClick={() => setPage((p) => p + 1)}>Next</button>
//     </div>
//   );
// }

// export default App;
