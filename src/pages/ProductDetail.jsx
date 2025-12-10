import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import './ProductDetail.css';

const ProductDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { addToCart } = useCart();
    const [quantity, setQuantity] = useState(1);
    const [selectedImage, setSelectedImage] = useState(0);

    const product = products.find(p => p.id === parseInt(id));

    if (!product) {
        return (
            <div className="product-not-found container">
                <h2>Product not found</h2>
                <Link to="/products" className="btn btn-primary">
                    Back to Products
                </Link>
            </div>
        );
    }

    const relatedProducts = products
        .filter(p => p.category === product.category && p.id !== product.id)
        .slice(0, 4);

    const handleAddToCart = () => {
        addToCart(product, quantity);
        navigate('/cart');
    };

    const handleQuantityChange = (delta) => {
        const newQuantity = quantity + delta;
        if (newQuantity >= 1 && newQuantity <= product.stock) {
            setQuantity(newQuantity);
        }
    };

    // Mock images (in real app, product would have multiple images)
    const images = [product.image, product.image, product.image];

    return (
        <div className="product-detail-page">
            <div className="container">
                <div className="breadcrumb">
                    <Link to="/">Home</Link>
                    <span>/</span>
                    <Link to="/products">Products</Link>
                    <span>/</span>
                    <span>{product.name}</span>
                </div>

                <div className="product-detail-grid">
                    <div className="product-gallery">
                        <div className="gallery-main">
                            <img src={images[selectedImage]} alt={product.name} />
                            {product.badge && (
                                <span className="product-badge badge badge-primary">{product.badge}</span>
                            )}
                        </div>
                        <div className="gallery-thumbnails">
                            {images.map((img, index) => (
                                <button
                                    key={index}
                                    onClick={() => setSelectedImage(index)}
                                    className={`thumbnail ${selectedImage === index ? 'active' : ''}`}
                                >
                                    <img src={img} alt={`${product.name} ${index + 1}`} />
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="product-details">
                        <div className="product-header">
                            <div className="product-category">{product.category}</div>
                            <h1 className="product-title">{product.name}</h1>

                            <div className="product-rating-section">
                                <div className="stars">
                                    {[...Array(5)].map((_, i) => (
                                        <svg key={i} width="20" height="20" viewBox="0 0 24 24" fill={i < Math.floor(product.rating) ? "#F59E0B" : "#374151"}>
                                            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                                        </svg>
                                    ))}
                                </div>
                                <span className="rating-text">{product.rating} ({product.reviews} reviews)</span>
                            </div>

                            <div className="product-price-section">
                                <div className="price-main">
                                    <span className="price-current">${product.price}</span>
                                    {product.originalPrice && (
                                        <span className="price-original">${product.originalPrice}</span>
                                    )}
                                </div>
                                {product.originalPrice && (
                                    <div className="price-savings">
                                        Save ${(product.originalPrice - product.price).toFixed(2)} (
                                        {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% off)
                                    </div>
                                )}
                            </div>

                            <p className="product-description">{product.description}</p>

                            <div className="product-features">
                                <h3>Key Features</h3>
                                <ul>
                                    {product.features.map((feature, index) => (
                                        <li key={index}>
                                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                                                <path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="product-stock">
                                {product.inStock ? (
                                    <div className="in-stock">
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                                            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                            <path d="M22 4L12 14.01l-3-3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                        In Stock ({product.stock} available)
                                    </div>
                                ) : (
                                    <div className="out-of-stock">
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                                            <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
                                            <path d="M15 9l-6 6M9 9l6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                                        </svg>
                                        Out of Stock
                                    </div>
                                )}
                            </div>

                            <div className="product-actions">
                                <div className="quantity-selector">
                                    <button
                                        onClick={() => handleQuantityChange(-1)}
                                        disabled={quantity <= 1}
                                        className="quantity-btn"
                                    >
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                                            <path d="M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                                        </svg>
                                    </button>
                                    <span className="quantity-value">{quantity}</span>
                                    <button
                                        onClick={() => handleQuantityChange(1)}
                                        disabled={quantity >= product.stock}
                                        className="quantity-btn"
                                    >
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                                            <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                                        </svg>
                                    </button>
                                </div>

                                <button
                                    onClick={handleAddToCart}
                                    disabled={!product.inStock}
                                    className="btn btn-primary btn-lg add-to-cart-btn"
                                >
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                                        <path d="M9 2L7 6H3L5 20H19L21 6H17L15 2H9Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                        <path d="M9 10V6M15 10V6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                    Add to Cart
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {relatedProducts.length > 0 && (
                    <div className="related-products">
                        <h2 className="section-title">Related Products</h2>
                        <div className="products-grid">
                            {relatedProducts.map((relatedProduct) => (
                                <Link
                                    key={relatedProduct.id}
                                    to={`/product/${relatedProduct.id}`}
                                    className="product-card card"
                                >
                                    <div className="product-image">
                                        <img src={relatedProduct.image} alt={relatedProduct.name} />
                                    </div>
                                    <div className="product-info">
                                        <h3 className="product-name">{relatedProduct.name}</h3>
                                        <div className="product-price">
                                            <span className="price-current">${relatedProduct.price}</span>
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ProductDetail;
