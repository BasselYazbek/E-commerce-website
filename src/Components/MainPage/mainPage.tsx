import React, { useEffect, useState } from "react";
import {
  FaCog,
  FaUser,
  FaShoppingCart,
  FaSearch,
  FaTimes,
  FaFilter,
} from "react-icons/fa";
import "./mainPage.css";

function MainPage() {
  const banners = [
    {
      title: "Fresh Groceries",
      description: "Daily essentials delivered to your door",
      image:
        "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1600&q=80",
    },
    {
      title: "Premium Fruits",
      description: "Hand-picked fruits with top quality",
      image:
        "https://images.unsplash.com/photo-1599599810694-b5ac4dd00b20?auto=format&fit=crop&w=1600&q=80",
    },
    {
      title: "Home & Kitchen",
      description: "Everything you need for your home",
      image:
        "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1600&q=80",
    },
    {
      title: "Electronics Sale",
      description: "Latest tech at unbeatable prices",
      image:
        "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=1600&q=80",
    },
  ];

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % banners.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  // All available categories
  const allCategories = [
    "Groceries",
    "Premium Fruits",
    "Electronics",
    "Home & Kitchen",
    "Fashion",
    "Beauty",
    "Sports",
    "Home Improvements",
    "Books",
    "Toys",
    "Pet Supplies",
    "Automotive",
  ];

  const items = Array.from({ length: 24 }, (_, i) => ({
    id: i + 1,
    name: `Product ${i + 1}`,
    price: (5 + i * 1.5).toFixed(2),
    description: "High quality product with great value",
    category: allCategories[i % allCategories.length],
    rating: (1 + (i % 50) * 0.1).toFixed(1),
    inStock: i % 3 !== 0,
    images: [
      `https://picsum.photos/seed/p${i + 1}-1/400/300`,
      `https://picsum.photos/seed/p${i + 1}-2/400/300`,
      `https://picsum.photos/seed/p${i + 1}-3/400/300`,
    ],
  }));

  const [imageIndex, setImageIndex] = useState<Record<number, number>>({});
  const [favorites, setFavorites] = useState<number[]>([]);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [cartItems, setCartItems] = useState<number[]>([]); // Array of product IDs

  // Filter states
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState([0, 50]);
  const [ratingRange, setRatingRange] = useState([1, 5]);
  const [inStockOnly, setInStockOnly] = useState(false);

  const toggleFavorite = (id: number) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]
    );
  };

  // Add to cart - only once per product
  const addToCart = (productId: number) => {
    if (!cartItems.includes(productId)) {
      setCartItems((prev) => [...prev, productId]);
    }
  };

  // Get total cart count
  const getTotalCartCount = () => {
    return cartItems.length;
  };

  const nextImage = (id: number, length: number) => {
    setImageIndex((prev) => ({
      ...prev,
      [id]: ((prev[id] ?? 0) + 1) % length,
    }));
  };

  const prevImage = (id: number, length: number) => {
    setImageIndex((prev) => ({
      ...prev,
      [id]: ((prev[id] ?? 0) - 1 + length) % length,
    }));
  };

  const toggleCategory = (cat: string) => {
    setSelectedCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  };

  const resetFilters = () => {
    setSelectedCategories([]);
    setPriceRange([0, 50]);
    setRatingRange([1, 5]);
    setInStockOnly(false);
    setSearchTerm("");
  };

  // Filter items
  const filteredItems = items.filter((item) => {
    const price = parseFloat(item.price);
    const rating = parseFloat(item.rating);

    const matchesSearch =
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory =
      selectedCategories.length === 0 ||
      selectedCategories.includes(item.category);
    const matchesPrice = price >= priceRange[0] && price <= priceRange[1];
    const matchesRating = rating >= ratingRange[0] && rating <= ratingRange[1];
    const matchesStock = !inStockOnly || item.inStock;

    return (
      matchesSearch &&
      matchesCategory &&
      matchesPrice &&
      matchesRating &&
      matchesStock
    );
  });

  const renderStars = (count: number) => {
    return "⭐".repeat(Math.floor(count));
  };

  return (
    <div className="full-page">
      {/* Header */}
      <div className="header">
        <div className="header-logo">
          <img
            src="https://cdn.dribbble.com/userupload/17039932/file/original-983633d1f6de58f5d871f174ff34f057.jpg?resize=400x0"
            alt="Logo"
          />
          <p>Happy Store</p>
        </div>

        <div className="header-input">
          <FaSearch />
          <input
            type="text"
            placeholder="Search essentials, groceries and more..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="header-buttons">
          <button>
            <FaCog />
            Settings
          </button>

          <button>
            <FaUser />
            Sign Up / Sign In
          </button>

          <button className="cart-button">
            <FaShoppingCart />
            Cart
            {getTotalCartCount() > 0 && (
              <span className="cart-badge">{getTotalCartCount()}</span>
            )}
          </button>
        </div>
      </div>

      {/* Categories Navigation */}
      <div className="categories">
        {allCategories.slice(0, 8).map((category, index) => (
          <button key={index}>{category}</button>
        ))}
      </div>

      {/* Banner Slider */}
      <div className="banner">
        <img src={banners[current].image} alt="banner" />

        <div className="banner-content">
          <h2>{banners[current].title}</h2>
          <p>{banners[current].description}</p>
          <button>Shop Now</button>
        </div>

        <div className="banner-dots">
          {banners.map((_, index) => (
            <span
              key={index}
              className={index === current ? "active" : ""}
              onClick={() => setCurrent(index)}
            />
          ))}
        </div>
      </div>

      {/* Main Content - Sidebar + Products */}
      <div className="products-container">
        {/* Toggle Button for Mobile */}
        <button
          className="sidebar-toggle"
          onClick={() => setSidebarOpen(!sidebarOpen)}
        >
          <FaFilter />
        </button>

        {/* Sidebar Filters */}
        <aside className={`filters-sidebar ${sidebarOpen ? "open" : ""}`}>
          <div className="filters-header">
            <h3>Filters</h3>
            <button
              className="close-sidebar"
              onClick={() => setSidebarOpen(false)}
            >
              <FaTimes />
            </button>
          </div>

          {/* Search in Filters */}
          <div className="filter-section">
            <div className="filter-title">
              <h4>Search</h4>
            </div>
            <input
              type="text"
              className="search-filter"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="filter-divider"></div>

          {/* Categories Section */}
          <div className="filter-section">
            <div className="filter-title">
              <h4>Categories</h4>
            </div>
            <div className="filter-options">
              {allCategories.map((cat) => (
                <label key={cat} className="checkbox-filter">
                  <input
                    type="checkbox"
                    checked={selectedCategories.includes(cat)}
                    onChange={() => toggleCategory(cat)}
                  />
                  <span className="checkmark"></span>
                  <span className="label-text">{cat}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="filter-divider"></div>

          {/* Price Range Section */}
          <div className="filter-section">
            <div className="filter-title">
              <h4>Price Range</h4>
            </div>
            <div className="price-filter">
              <div className="price-inputs">
                <input
                  type="number"
                  min="0"
                  max="50"
                  value={priceRange[0]}
                  onChange={(e) =>
                    setPriceRange([parseInt(e.target.value), priceRange[1]])
                  }
                  className="price-input"
                />
                <span className="price-dash">-</span>
                <input
                  type="number"
                  min="0"
                  max="50"
                  value={priceRange[1]}
                  onChange={(e) =>
                    setPriceRange([priceRange[0], parseInt(e.target.value)])
                  }
                  className="price-input"
                />
              </div>
              <input
                type="range"
                min="0"
                max="50"
                value={priceRange[1]}
                onChange={(e) =>
                  setPriceRange([priceRange[0], parseInt(e.target.value)])
                }
                className="price-slider"
              />
              <div className="price-labels">
                <span>${priceRange[0]}</span>
                <span>${priceRange[1]}+</span>
              </div>
            </div>
          </div>

          <div className="filter-divider"></div>

          {/* Star Rating Section */}
          <div className="filter-section">
            <div className="filter-title">
              <h4>Rating</h4>
            </div>
            <div className="rating-filter">
              <div className="rating-inputs">
                <input
                  type="number"
                  min="1"
                  max="5"
                  step="0.5"
                  value={ratingRange[0]}
                  onChange={(e) =>
                    setRatingRange([parseFloat(e.target.value), ratingRange[1]])
                  }
                  className="rating-input"
                />
                <span className="rating-dash">-</span>
                <input
                  type="number"
                  min="1"
                  max="5"
                  step="0.5"
                  value={ratingRange[1]}
                  onChange={(e) =>
                    setRatingRange([ratingRange[0], parseFloat(e.target.value)])
                  }
                  className="rating-input"
                />
              </div>
              <input
                type="range"
                min="1"
                max="5"
                step="0.5"
                value={ratingRange[1]}
                onChange={(e) =>
                  setRatingRange([ratingRange[0], parseFloat(e.target.value)])
                }
                className="rating-slider"
              />
              <div className="rating-labels">
                <span>
                  {renderStars(ratingRange[0])} {ratingRange[0].toFixed(1)}
                </span>
                <span>
                  {renderStars(ratingRange[1])} {ratingRange[1].toFixed(1)}
                </span>
              </div>
            </div>
          </div>

          <div className="filter-divider"></div>

          {/* Stock Filter */}
          <div className="filter-section">
            <label className="checkbox-filter">
              <input
                type="checkbox"
                checked={inStockOnly}
                onChange={(e) => setInStockOnly(e.target.checked)}
              />
              <span className="checkmark"></span>
              <span className="label-text">In Stock Only</span>
            </label>
          </div>

          <button className="reset-filters" onClick={resetFilters}>
            Reset Filters
          </button>
        </aside>

        {/* Products Grid */}
        <div className="products-wrapper">
          <div className="results-header">
            <h2>Products</h2>
            <span className="results-count">
              {filteredItems.length} results
            </span>
          </div>

          <div className="products-grid">
            {filteredItems.map((item) => {
              const currentImg = imageIndex[item.id] ?? 0;
              const isInCart = cartItems.includes(item.id);

              return (
                <div className="product-card" key={item.id}>
                  {!item.inStock && (
                    <div className="out-of-stock">Out of Stock</div>
                  )}

                  <button
                    className={`favorite ${
                      favorites.includes(item.id) ? "active" : ""
                    }`}
                    onClick={() => toggleFavorite(item.id)}
                  >
                    ♥
                  </button>

                  <div className="product-image">
                    <img src={item.images[currentImg]} alt={item.name} />

                    <button
                      className="img-nav left"
                      onClick={() => prevImage(item.id, item.images.length)}
                    >
                      ‹
                    </button>

                    <button
                      className="img-nav right"
                      onClick={() => nextImage(item.id, item.images.length)}
                    >
                      ›
                    </button>
                  </div>

                  <div className="product-info">
                    <span className="category-badge">{item.category}</span>
                    <h3>{item.name}</h3>
                    <p className="description">{item.description}</p>

                    <div className="rating">
                      <span className="stars">
                        {renderStars(parseFloat(item.rating))}
                      </span>
                      <span className="rating-text">({item.rating})</span>
                    </div>

                    <div className="product-footer">
                      <span className="price">${item.price}</span>
                      <button
                        className={`add-cart ${isInCart ? "added" : ""}`}
                        onClick={() => addToCart(item.id)}
                        disabled={isInCart}
                      >
                        {isInCart ? "✓ Added" : "Add to Cart"}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {filteredItems.length === 0 && (
            <div className="no-results">
              <p>No products found matching your filters.</p>
              <button className="reset-button" onClick={resetFilters}>
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Overlay */}
      <div
        className={`sidebar-overlay ${sidebarOpen ? "open" : ""}`}
        onClick={() => setSidebarOpen(false)}
      ></div>
    </div>
  );
}

export default MainPage;
