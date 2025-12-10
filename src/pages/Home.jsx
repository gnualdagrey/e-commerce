import { Link } from 'react-router-dom';
import { featuredProducts } from '../data/products';
import { useCart } from '../context/CartContext';
import './Home.css';

const Home = () => {
    const { addToCart } = useCart();

    const handleAddToCart = (product) => {
        addToCart(product);
    };

    return (
        <div className="home">
            {/* Hero Section */}
            <section className="hero">
                <div className="hero-background">
                    <div className="hero-gradient"></div>
                    <div className="hero-pattern"></div>
                </div>
                <div className="hero-content container">
                    <div className="hero-text animate-fade-in">
                        <span className="hero-badge">New Collection 2024</span>
                        <h1 className="hero-title">
                            Discover Your
                            <span className="text-gradient"> Perfect Style</span>
                        </h1>
                        <p className="hero-description">
                            Explore our curated collection of premium products designed to elevate your lifestyle.
                            From cutting-edge electronics to timeless fashion pieces.
                        </p>
                        <div className="hero-actions">
                            <Link to="/products" className="btn btn-primary btn-lg">
                                Shop Now
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                                    <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </Link>
                            <Link to="/products" className="btn btn-outline btn-lg">
                                View Collection
                            </Link>
                        </div>
                        <div className="hero-stats">
                            <div className="stat-item">
                                <div className="stat-value">10K+</div>
                                <div className="stat-label">Happy Customers</div>
                            </div>
                            <div className="stat-divider"></div>
                            <div className="stat-item">
                                <div className="stat-value">500+</div>
                                <div className="stat-label">Premium Products</div>
                            </div>
                            <div className="stat-divider"></div>
                            <div className="stat-item">
                                <div className="stat-value">4.9</div>
                                <div className="stat-label">Average Rating</div>
                            </div>
                        </div>
                    </div>
                    <div className="hero-image animate-float">
                        <div className="hero-image-wrapper">
                            <img
                                src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80"
                                alt="Shopping"
                            />
                            <div className="hero-image-overlay"></div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="features">
                <div className="container">
                    <div className="features-grid">
                        <div className="feature-card card-glass">
                            <div className="feature-icon">
                                <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
                                    <path d="M20 7h-4V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2zM10 5h4v2h-4V5z" fill="url(#feature-gradient-1)" />
                                    <defs>
                                        <linearGradient id="feature-gradient-1" x1="2" y1="3" x2="22" y2="21" gradientUnits="userSpaceOnUse">
                                            <stop stopColor="#A855F7" />
                                            <stop offset="1" stopColor="#EC4899" />
                                        </linearGradient>
                                    </defs>
                                </svg>
                            </div>
                            <h3>Premium Quality</h3>
                            <p>Handpicked products from trusted brands ensuring the highest quality standards.</p>
                        </div>

                        <div className="feature-card card-glass">
                            <div className="feature-icon">
                                <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
                                    <path d="M12 22s-8-4.5-8-11.8A8 8 0 0 1 12 2a8 8 0 0 1 8 8.2c0 7.3-8 11.8-8 11.8z" fill="url(#feature-gradient-2)" />
                                    <path d="M12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6z" fill="white" />
                                    <defs>
                                        <linearGradient id="feature-gradient-2" x1="4" y1="2" x2="20" y2="22" gradientUnits="userSpaceOnUse">
                                            <stop stopColor="#3B82F6" />
                                            <stop offset="1" stopColor="#8B5CF6" />
                                        </linearGradient>
                                    </defs>
                                </svg>
                            </div>
                            <h3>Fast Delivery</h3>
                            <p>Free shipping on orders over $50. Get your products delivered within 2-3 business days.</p>
                        </div>

                        <div className="feature-card card-glass">
                            <div className="feature-icon">
                                <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
                                    <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z" fill="url(#feature-gradient-3)" />
                                    <path d="M9 12l2 2 4-4" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                    <defs>
                                        <linearGradient id="feature-gradient-3" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
                                            <stop stopColor="#10B981" />
                                            <stop offset="1" stopColor="#059669" />
                                        </linearGradient>
                                    </defs>
                                </svg>
                            </div>
                            <h3>Secure Payment</h3>
                            <p>Your transactions are protected with industry-standard encryption and security.</p>
                        </div>

                        <div className="feature-card card-glass">
                            <div className="feature-icon">
                                <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
                                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10z" fill="url(#feature-gradient-4)" />
                                    <defs>
                                        <linearGradient id="feature-gradient-4" x1="3" y1="3" x2="21" y2="21" gradientUnits="userSpaceOnUse">
                                            <stop stopColor="#F59E0B" />
                                            <stop offset="1" stopColor="#EF4444" />
                                        </linearGradient>
                                    </defs>
                                </svg>
                            </div>
                            <h3>24/7 Support</h3>
                            <p>Our dedicated support team is always ready to help you with any questions.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Featured Products */}
            <section className="featured-products">
                <div className="container">
                    <div className="section-header">
                        <div>
                            <span className="section-badge">Featured</span>
                            <h2 className="section-title">Trending Products</h2>
                            <p className="section-description">
                                Discover our most popular items loved by thousands of customers
                            </p>
                        </div>
                        <Link to="/products" className="btn btn-outline">
                            View All
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                                <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </Link>
                    </div>

                    <div className="products-grid">
                        {featuredProducts.map((product) => (
                            <div key={product.id} className="product-card card">
                                <Link to={`/product/${product.id}`} className="product-image-link">
                                    <div className="product-image">
                                        <img src={product.image} alt={product.name} />
                                        {product.badge && (
                                            <span className="product-badge badge badge-primary">{product.badge}</span>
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
                                        >
                                            Add to Cart
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="cta-section">
                <div className="container">
                    <div className="cta-card card-glass">
                        <div className="cta-content">
                            <h2 className="cta-title">
                                Ready to Start Shopping?
                            </h2>
                            <p className="cta-description">
                                Join thousands of satisfied customers and discover amazing products at unbeatable prices.
                            </p>
                            <Link to="/products" className="btn btn-primary btn-lg">
                                Explore Products
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                                    <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </Link>
                        </div>
                        <div className="cta-image">
                            <img
                                src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=800&q=80"
                                alt="Shopping bags"
                            />
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
