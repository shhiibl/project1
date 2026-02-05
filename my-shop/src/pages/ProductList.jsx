import React, { useState, useEffect } from "react";
import ProductCard from "../components/ProductCard";
import { useSearchParams } from "react-router-dom";
import { API_URL } from "../config";

export default function ProductList() {
  const [products, setProducts] = useState([]);

  const [searchParams, setSearchParams] = useSearchParams();

 
  const categoryFromUrl = searchParams.get("category") || "All";
  const pageFromUrl = parseInt(searchParams.get("page")) || 1;

  const [selectedCategory, setSelectedCategory] = useState(categoryFromUrl);
  const [currentPage, setCurrentPage] = useState(pageFromUrl);
  const [search, setSearch] = useState("");
  const [sortOrder, setSortOrder] = useState("none");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const itemsPerPage = 6;

  
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch(`${API_URL}/products`);
        if (!res.ok) throw new Error("Failed to fetch products");
        const data = await res.json();
        setProducts(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);


  const filtered =
    selectedCategory === "All"
      ? products
      : products.filter((p) => p.category === selectedCategory);

  
  const searched = filtered.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  
  let sorted = [...searched];
  if (sortOrder === "low-high") sorted.sort((a, b) => a.price - b.price);
  if (sortOrder === "high-low") sorted.sort((a, b) => b.price - a.price);

  
  const totalPages = Math.ceil(sorted.length / itemsPerPage);

  const paginated = sorted.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  
  const handleFilter = (category) => {
    setSelectedCategory(category);
    setCurrentPage(1);

    setSearchParams({
      category: category,
      page: 1
    });
  };

  if (loading)
    return (
      <div className="pt-32 text-center text-gray-600 text-lg">Loading...</div>
    );

  if (error)
    return (
      <div className="pt-32 text-center text-red-500 text-lg">{error}</div>
    );

  return (
    <div className="pt-24 max-w-6xl mx-auto px-6">
      <h1 className="text-3xl font-semibold mb-6 text-center text-gray-900">
        Our Sneakers
      </h1>

      
      <div className="flex justify-center items-center gap-4 mb-10 flex-wrap">
        {["All", "Men", "Women"].map((cat) => (
          <button
            key={cat}
            onClick={() => handleFilter(cat)}
            className={`px-4 py-2 rounded-full text-sm font-medium border transition-all duration-200 ${
              selectedCategory === cat
                ? "bg-black text-white shadow-md border-transparent hover:bg-gray-800"
                : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
            }`}
          >
            {cat}
          </button>
        ))}

        
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setCurrentPage(1);
            setSearchParams({
              category: selectedCategory,
              page: 1
            });
          }}
          className="border px-3 py-2 rounded-md w-48"
        />

        
        <select
          value={sortOrder}
          onChange={(e) => {
            setSortOrder(e.target.value);
            setCurrentPage(1);
            setSearchParams({
              category: selectedCategory,
              page: 1
            });
          }}
          className="border px-3 py-2 rounded-md"
        >
          <option value="none">Sort</option>
          <option value="low-high">Price: Low to High</option>
          <option value="high-low">Price: High to Low</option>
        </select>
      </div>

      
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {paginated.length > 0 ? (
          paginated.map((p) => <ProductCard key={p.id} {...p} />)
        ) : (
          <p className="text-center col-span-full text-gray-500">
            No products found.
          </p>
        )}
      </div>

      
      <div className="flex justify-center mt-10 gap-2">
        {Array.from({ length: totalPages }, (_, i) => (
          <button
            key={i}
            onClick={() => {
              setCurrentPage(i + 1);
              setSearchParams({
                category: selectedCategory,
                page: i + 1
              });
            }}
            className={`px-3 py-1 rounded-md border transition-all duration-200 ${
              currentPage === i + 1
                ? "bg-black text-white shadow-md border-transparent hover:bg-gray-800"
                : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
            }`}
          >
            {i + 1}
          </button>
        ))}
      </div>
    </div>
  );
}
