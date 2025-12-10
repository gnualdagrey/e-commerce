import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './Account.css';

const Account = () => {
    const { user, login, logout, updateUserProfile } = useCart();
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const [activeTab, setActiveTab] = useState('profile');
    const [isLogin, setIsLogin] = useState(true);
    const [showSuccess, setShowSuccess] = useState(false);

    const [loginData, setLoginData] = useState({
        email: '',
        password: ''
    });

    const [signupData, setSignupData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: ''
    });

    const [profileData, setProfileData] = useState({
        name: user?.name || '',
        email: user?.email || '',
        phone: user?.phone || '',
        address: user?.address || ''
    });

    useEffect(() => {
        if (searchParams.get('order') === 'success') {
            setShowSuccess(true);
            setActiveTab('orders');
            setTimeout(() => setShowSuccess(false), 5000);
        }
    }, [searchParams]);

    const handleLogin = (e) => {
        e.preventDefault();
        // Simulate login
        login({
            name: 'John Doe',
            email: loginData.email,
            phone: '+1 234 567 8900',
            address: '123 Main St, New York, NY 10001'
        });
    };

    const handleSignup = (e) => {
        e.preventDefault();
        if (signupData.password !== signupData.confirmPassword) {
            alert('Passwords do not match!');
            return;
        }
        // Simulate signup
        login({
            name: signupData.name,
            email: signupData.email,
            phone: '',
            address: ''
        });
    };

    const handleProfileUpdate = (e) => {
        e.preventDefault();
        updateUserProfile(profileData);
        alert('Profile updated successfully!');
    };

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    // Mock orders data
    const orders = [
        {
            id: 'ORD-001',
            date: '2024-01-15',
            total: 299.99,
            status: 'Delivered',
            items: 3
        },
        {
            id: 'ORD-002',
            date: '2024-01-10',
            total: 149.99,
            status: 'In Transit',
            items: 2
        }
    ];

    if (!user) {
        return (
            <div className="auth-page">
                <div className="container">
                    <div className="auth-container">
                        <div className="auth-card card">
                            <div className="auth-header">
                                <h1>{isLogin ? 'Welcome Back' : 'Create Account'}</h1>
                                <p>{isLogin ? 'Sign in to your account' : 'Join us today'}</p>
                            </div>

                            <div className="auth-tabs">
                                <button
                                    onClick={() => setIsLogin(true)}
                                    className={`auth-tab ${isLogin ? 'active' : ''}`}
                                >
                                    Sign In
                                </button>
                                <button
                                    onClick={() => setIsLogin(false)}
                                    className={`auth-tab ${!isLogin ? 'active' : ''}`}
                                >
                                    Sign Up
                                </button>
                            </div>

                            {isLogin ? (
                                <form onSubmit={handleLogin} className="auth-form">
                                    <div className="input-group">
                                        <label className="input-label">Email Address</label>
                                        <input
                                            type="email"
                                            value={loginData.email}
                                            onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
                                            className="input-field"
                                            required
                                        />
                                    </div>

                                    <div className="input-group">
                                        <label className="input-label">Password</label>
                                        <input
                                            type="password"
                                            value={loginData.password}
                                            onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                                            className="input-field"
                                            required
                                        />
                                    </div>

                                    <button type="submit" className="btn btn-primary btn-lg auth-submit">
                                        Sign In
                                    </button>
                                </form>
                            ) : (
                                <form onSubmit={handleSignup} className="auth-form">
                                    <div className="input-group">
                                        <label className="input-label">Full Name</label>
                                        <input
                                            type="text"
                                            value={signupData.name}
                                            onChange={(e) => setSignupData({ ...signupData, name: e.target.value })}
                                            className="input-field"
                                            required
                                        />
                                    </div>

                                    <div className="input-group">
                                        <label className="input-label">Email Address</label>
                                        <input
                                            type="email"
                                            value={signupData.email}
                                            onChange={(e) => setSignupData({ ...signupData, email: e.target.value })}
                                            className="input-field"
                                            required
                                        />
                                    </div>

                                    <div className="input-group">
                                        <label className="input-label">Password</label>
                                        <input
                                            type="password"
                                            value={signupData.password}
                                            onChange={(e) => setSignupData({ ...signupData, password: e.target.value })}
                                            className="input-field"
                                            required
                                        />
                                    </div>

                                    <div className="input-group">
                                        <label className="input-label">Confirm Password</label>
                                        <input
                                            type="password"
                                            value={signupData.confirmPassword}
                                            onChange={(e) => setSignupData({ ...signupData, confirmPassword: e.target.value })}
                                            className="input-field"
                                            required
                                        />
                                    </div>

                                    <button type="submit" className="btn btn-primary btn-lg auth-submit">
                                        Create Account
                                    </button>
                                </form>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="account-page">
            <div className="container">
                {showSuccess && (
                    <div className="success-banner">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M22 4L12 14.01l-3-3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        <span>Order placed successfully! Thank you for your purchase.</span>
                    </div>
                )}

                <div className="account-header">
                    <div>
                        <h1 className="page-title">My Account</h1>
                        <p className="page-description">Manage your account and orders</p>
                    </div>
                    <button onClick={handleLogout} className="btn btn-outline">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        Logout
                    </button>
                </div>

                <div className="account-grid">
                    <div className="account-sidebar">
                        <div className="user-info card">
                            <div className="user-avatar-large">
                                {user.name.charAt(0).toUpperCase()}
                            </div>
                            <h3>{user.name}</h3>
                            <p>{user.email}</p>
                        </div>

                        <nav className="account-nav">
                            <button
                                onClick={() => setActiveTab('profile')}
                                className={`nav-item ${activeTab === 'profile' ? 'active' : ''}`}
                            >
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                                Profile
                            </button>
                            <button
                                onClick={() => setActiveTab('orders')}
                                className={`nav-item ${activeTab === 'orders' ? 'active' : ''}`}
                            >
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                                    <path d="M9 2L7 6H3L5 20H19L21 6H17L15 2H9Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                                Orders
                            </button>
                        </nav>
                    </div>

                    <div className="account-content">
                        {activeTab === 'profile' && (
                            <div className="content-section card">
                                <h2 className="section-title">Profile Information</h2>
                                <form onSubmit={handleProfileUpdate} className="profile-form">
                                    <div className="input-group">
                                        <label className="input-label">Full Name</label>
                                        <input
                                            type="text"
                                            value={profileData.name}
                                            onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                                            className="input-field"
                                        />
                                    </div>

                                    <div className="input-group">
                                        <label className="input-label">Email Address</label>
                                        <input
                                            type="email"
                                            value={profileData.email}
                                            onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                                            className="input-field"
                                        />
                                    </div>

                                    <div className="input-group">
                                        <label className="input-label">Phone Number</label>
                                        <input
                                            type="tel"
                                            value={profileData.phone}
                                            onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
                                            className="input-field"
                                        />
                                    </div>

                                    <div className="input-group">
                                        <label className="input-label">Address</label>
                                        <textarea
                                            value={profileData.address}
                                            onChange={(e) => setProfileData({ ...profileData, address: e.target.value })}
                                            className="input-field"
                                            rows="3"
                                        />
                                    </div>

                                    <button type="submit" className="btn btn-primary">
                                        Save Changes
                                    </button>
                                </form>
                            </div>
                        )}

                        {activeTab === 'orders' && (
                            <div className="content-section card">
                                <h2 className="section-title">Order History</h2>
                                <div className="orders-list">
                                    {orders.map((order) => (
                                        <div key={order.id} className="order-card">
                                            <div className="order-header">
                                                <div>
                                                    <div className="order-id">Order #{order.id}</div>
                                                    <div className="order-date">{order.date}</div>
                                                </div>
                                                <span className={`order-status badge ${order.status === 'Delivered' ? 'badge-success' : 'badge-primary'}`}>
                                                    {order.status}
                                                </span>
                                            </div>
                                            <div className="order-details">
                                                <div className="order-info">
                                                    <span>{order.items} items</span>
                                                    <span className="order-total">${order.total.toFixed(2)}</span>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Account;
