import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './Header.css';

const Header = () => {
    const { getCartCount, user, logout } = useCart();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <header className="header">
            <div className="header-container container">
                <Link to="/" className="logo">
                    <div className="logo-icon">
                        <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                            <path d="M16 2L2 8L16 14L30 8L16 2Z" fill="url(#gradient1)" />
                            <path d="M2 24L16 30L30 24V8L16 14L2 8V24Z" fill="url(#gradient2)" />
                            <defs>
                                <linearGradient id="gradient1" x1="2" y1="2" x2="30" y2="14" gradientUnits="userSpaceOnUse">
                                    <stop stopColor="#A855F7" />
                                    <stop offset="1" stopColor="#EC4899" />
                                </linearGradient>
                                <linearGradient id="gradient2" x1="2" y1="8" x2="30" y2="30" gradientUnits="userSpaceOnUse">
                                    <stop stopColor="#3B82F6" />
                                    <stop offset="1" stopColor="#8B5CF6" />
                                </linearGradient>
                            </defs>
                        </svg>
                    </div>
                    <span className="logo-text">LuxeShop</span>
                </Link>

                <nav className="nav-menu">
                    <Link to="/" className="nav-link">Home</Link>
                    <Link to="/products" className="nav-link">Products</Link>
                    <Link to="/cart" className="nav-link">Cart</Link>
                    {user ? (
                        <Link to="/account" className="nav-link">Account</Link>
                    ) : null}
                </nav>

                <div className="header-actions">
                    <div className="search-container">
                        <input
                            type="text"
                            placeholder="Search products..."
                            className="search-input"
                        />
                        <svg className="search-icon" width="20" height="20" viewBox="0 0 20 20" fill="none">
                            <path d="M9 17A8 8 0 1 0 9 1a8 8 0 0 0 0 16zM19 19l-4.35-4.35" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </div>

                    <Link to="/cart" className="cart-button">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                            <path d="M9 2L7 6H3L5 20H19L21 6H17L15 2H9Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M9 10V6M15 10V6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        {getCartCount() > 0 && (
                            <span className="cart-badge">{getCartCount()}</span>
                        )}
                    </Link>

                    {user ? (
                        <div className="user-menu">
                            <button className="user-button">
                                <div className="user-avatar">
                                    {user.name.charAt(0).toUpperCase()}
                                </div>
                                <span className="user-name">{user.name}</span>
                            </button>
                            <div className="user-dropdown">
                                <Link to="/account" className="dropdown-item">
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                    My Account
                                </Link>
                                <button onClick={handleLogout} className="dropdown-item">
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                                        <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                    Logout
                                </button>
                            </div>
                        </div>
                    ) : (
                        <Link to="/account" className="btn btn-primary btn-sm">
                            Sign In
                        </Link>
                    )}
                </div>
            </div>
        </header>
    );
};

export default Header;
