import React, { useState, useEffect } from "react";
import CustomSlider from "./CustomSlider";
import ProductCard from "./ProductCard";
import bannerImage from "../assets/banner-1.jpg";
import banner2Image from "../assets/banner-2.jpg";
import newsletterBg from "../assets/newslatter.jpg";

const HomePageNew = ({ searchTerm: externalSearchTerm = "" }) => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortBy, setSortBy] = useState("default");
  const [categories, setCategories] = useState([]);

  // Fetch products from API
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch("https://fakestoreapi.com/products");
        const data = await response.json();
        setProducts(data);
        setFilteredProducts(data);

        // Extract unique categories
        const cats = ["all", ...new Set(data.map((p) => p.category))];
        setCategories(cats);

        setLoading(false);
      } catch (error) {
        console.error("Error fetching products:", error);
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // Filter and sort products
  useEffect(() => {
    let result = products;

    // Category filter
    if (selectedCategory !== "all") {
      result = result.filter((p) => p.category === selectedCategory);
    }

    // Search filter
    if (externalSearchTerm) {
      result = result.filter((p) =>
        p.title.toLowerCase().includes(externalSearchTerm.toLowerCase())
      );
    }

    // Sorting
    if (sortBy === "price-low") {
      result = [...result].sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-high") {
      result = [...result].sort((a, b) => b.price - a.price);
    } else if (sortBy === "title-a-z") {
      result = [...result].sort((a, b) => a.title.localeCompare(b.title));
    }

    setFilteredProducts(result);
  }, [externalSearchTerm, selectedCategory, sortBy, products]);

  const sliderImages = [bannerImage, banner2Image];

  return (
    <>
      <main className="min-h-screen overflow-x-hidden bg-gray-50">
        {/* Custom Slider Banner - Full Width */}
        <section className="w-full bg-gray-100 px-4 sm:px-6 lg:px-10 py-4">
          <CustomSlider slides={sliderImages} autoplay={true} />
        </section>

        {/* Filters Section - Full Width */}
     <section className="w-full h-14 flex items-center  border-b border-gray-200">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
    
    {/* Top Row */}
    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 ">
      
      {/* Category Filters */}
      <div className="flex flex-wrap gap-3">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`p-4 rounded-2xl text-sm font-medium transition-all duration-200 ${
              selectedCategory === cat
                ? "bg-orange-500 text-white shadow-md scale-105"
                : "bg-gray-100 text-gray-700 hover:bg-orange-50 hover:text-orange-600"
            }`}
          >
            {cat.charAt(0).toUpperCase() + cat.slice(1)}
          </button>
        ))}
      </div>

      {/* Sort Dropdown */}
      <div className="flex items-center gap-3">
        <span className="text-sm text-gray-500 font-medium">
          Sort By:
        </span>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="bg-gray-50 border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400 transition"
        >
          <option value="default">Default</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
          <option value="title-a-z">Title: A-Z</option>
        </select>
    <div >
      <p className="text-sm text-gray-500">
        Showing <span className="font-semibold text-gray-700">{filteredProducts.length}</span> products
      </p>
    </div>
      </div>

    </div>

    {/* Results Count */}

  </div>
</section>

        {/* Products Grid - Full Width */}
        <section className="w-full px-4 sm:px-6 lg:px-10 py-6 sm:py-8">
          <h2 className="mb-4 sm:mb-6 text-2xl sm:text-3xl font-bold text-gray-900">
            Special Products For You
          </h2>

          {loading ? (
            <div className="flex justify-center items-center h-64">
              <div className="text-gray-500 text-lg">Loading products...</div>
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="flex justify-center items-center h-64">
              <div className="text-gray-500 text-lg">No products found</div>
            </div>
          ) : (
            <div className="grid gap-3 sm:gap-4 lg:gap-6 grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </section>

        {/* Newsletter Section - Full Width */}
        <section
          className="w-full px-4 text-center text-white py-10 flex items-center justify-start"
          style={{ backgroundImage: `url(${newsletterBg})` }}
        >
          <div className="mx-auto max-w-2xl  rounded-xl px-4  ">
            <h3 className="mb-4 sm:mb-6 text-2xl sm:text-4xl font-bold">Join Our Newsletter</h3>
            <div className="flex h-10 bg-white">
              <input
                type="email"
                placeholder="Enter Your Email"
                className="  border-none  w-full bg-white sm:px-4 text-gray-900 outline-none"
              />
              <button className=" sm:w-auto rounded-lg bg-orange-500 px-6 sm:px-8 py-2 sm:py-3 font-semibold text-white hover:bg-orange-600 transition-colors">
                Subscribe 
              </button>
            </div>
          </div>
        </section>
      </main>

    </>
  );
};

export default HomePageNew;
