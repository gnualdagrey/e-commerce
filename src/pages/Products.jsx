import { useState } from 'react';
import { Link } from 'react-router-dom';
import { products, categories } from '../data/products';
import { useCart } from '../context/CartContext';
import './Products.css';

const Products = () => {
    const { addToCart } = useCart();
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [sortBy, setSortBy] = useState('featured');
    const [priceRange, setPriceRange] = useState([0, 500]);

    const filteredProducts = products.filter(product => {
        const categoryMatch = selectedCategory === 'all' ||
            product.category.toLowerCase() === selectedCategory.toLowerCase();
        const priceMatch = product.price >= priceRange[0] && product.price <= priceRange[1];
        return categoryMatch && priceMatch;
    });

    const sortedProducts = [...filteredProducts].sort((a, b) => {
        switch (sortBy) {
            case 'price-low':
                return a.price - b.price;
            case 'price-high':
                return b.price - a.price;
            case 'rating':
                return b.rating - a.rating;
            case 'name':
                return a.name.localeCompare(b.name);
            default:
                return 0;
        }
    });

    const handleAddToCart = (product) => {
        addToCart(product);
    };

    return (
        <div className="products-page">
            <div className="products-header">
                <div className="container">
                    <h1 className="page-title">Our Products</h1>
                    <p className="page-description">
                        Discover our complete collection of premium products
                    </p>
                </div>
            </div>

            <div className="products-container container">
                <aside className="products-sidebar">
                    <div className="filter-section">
                        <h3 className="filter-title">Categories</h3>
                        <div className="category-list">
                            {categories.map(category => (
                                <button
                                    key={category.id}
                                    onClick={() => setSelectedCategory(category.id)}
                                    className={`category-item ${selectedCategory === category.id ? 'active' : ''}`}
                                >
                                    <span className="category-name">{category.name}</span>
                                    <span className="category-count">{category.count}</span>
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="filter-section">
                        <h3 className="filter-title">Price Range</h3>
                        <div className="price-range">
                            <div className="price-inputs">
                                <div className="price-input-group">
                                    <label>Min</label>
                                    <input
                                        type="number"
                                        value={priceRange[0]}
                                        onChange={(e) => setPriceRange([Number(e.target.value), priceRange[1]])}
                                        className="price-input"
                                    />
                                </div>
                                <div className="price-input-group">
                                    <label>Max</label>
                                    <input
                                        type="number"
                                        value={priceRange[1]}
                                        onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                                        className="price-input"
                                    />
                                </div>
                            </div>
                            <input
                                type="range"
                                min="0"
                                max="500"
                                value={priceRange[1]}
                                onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                                className="price-slider"
                            />
                        </div>
                    </div>

                    <div className="filter-section">
                        <h3 className="filter-title">Sort By</h3>
                        <select
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                            className="sort-select input-field"
                        >
                            <option value="featured">Featured</option>
                            <option value="price-low">Price: Low to High</option>
                            <option value="price-high">Price: High to Low</option>
                            <option value="rating">Highest Rated</option>
                            <option value="name">Name: A to Z</option>
                        </select>
                    </div>
                </aside>

                <div className="products-main">
                    <div className="products-toolbar">
                        <div className="products-count">
                            Showing <strong>{sortedProducts.length}</strong> products
                        </div>
                    </div>

                    <div className="products-grid">
                        {sortedProducts.map((product) => (
                            <div key={product.id} className="product-card card">
                                <Link to={`/product/${product.id}`} className="product-image-link">
                                    <div className="product-image">
                                        <img src={product.image} alt={product.name} />
                                        {product.badge && (
                                            <span className="product-badge badge badge-primary">{product.badge}</span>
                                        )}
                                        {!product.inStock && (
                                            <div className="out-of-stock-overlay">
                                                <span>Out of Stock</span>
                                            </div>
                                        )}
                                    </div>
                                </Link>
                                <div className="product-info">
                                    <div className="product-category">{product.category}</div>
                                    <Link to={`/product/${product.id}`}>
                                        <h3 className="product-name">{product.name}</h3>
                                    </Link>
                                    <div className="product-rating">
                                        <div className="stars">
                                            {[...Array(5)].map((_, i) => (
                                                <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill={i < Math.floor(product.rating) ? "#F59E0B" : "#374151"}>
                                                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                                                </svg>
                                            ))}
                                        </div>
                                        <span className="rating-text">{product.rating} ({product.reviews})</span>
                                    </div>
                                    <p className="product-description-short">
                                        {product.description.substring(0, 80)}...
                                    </p>
                                    <div className="product-footer">
                                        <div className="product-price">
                                            <span className="price-current">${product.price}</span>
                                            {product.originalPrice && (
                                                <span className="price-original">${product.originalPrice}</span>
                                            )}
                                        </div>
                                        <button
                                            onClick={() => handleAddToCart(product)}
                                            className="btn btn-primary btn-sm"
                                            disabled={!product.inStock}
                                        >
                                            {product.inStock ? 'Add to Cart' : 'Out of Stock'}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {sortedProducts.length === 0 && (
                        <div className="no-products">
                            <svg width="64" height="64" viewBox="0 0 24 24" fill="none">
                                <path d="M20 7H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2z" stroke="currentColor" strokeWidth="2" />
                                <path d="M9 7V5a3 3 0 0 1 6 0v2" stroke="currentColor" strokeWidth="2" />
                            </svg>
                            <h3>No products found</h3>
                            <p>Try adjusting your filters to find what you're looking for.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Products;
