import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './Checkout.css';

const Checkout = () => {
    const { cartItems, getCartTotal, clearCart, user } = useCart();
    const navigate = useNavigate();
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        email: user?.email || '',
        firstName: user?.name?.split(' ')[0] || '',
        lastName: user?.name?.split(' ')[1] || '',
        address: '',
        city: '',
        state: '',
        zipCode: '',
        country: 'United States',
        cardNumber: '',
        cardName: '',
        expiryDate: '',
        cvv: ''
    });

    const subtotal = getCartTotal();
    const shipping = subtotal > 50 ? 0 : 9.99;
    const tax = subtotal * 0.1;
    const total = subtotal + shipping + tax;

    const handleInputChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Simulate order processing
        setTimeout(() => {
            clearCart();
            navigate('/account?order=success');
        }, 1000);
    };

    if (cartItems.length === 0) {
        navigate('/cart');
        return null;
    }

    return (
        <div className="checkout-page">
            <div className="container">
                <div className="checkout-header">
                    <h1 className="page-title">Checkout</h1>
                    <div className="checkout-steps">
                        <div className={`step ${step >= 1 ? 'active' : ''}`}>
                            <div className="step-number">1</div>
                            <span>Shipping</span>
                        </div>
                        <div className="step-divider"></div>
                        <div className={`step ${step >= 2 ? 'active' : ''}`}>
                            <div className="step-number">2</div>
                            <span>Payment</span>
                        </div>
                        <div className="step-divider"></div>
                        <div className={`step ${step >= 3 ? 'active' : ''}`}>
                            <div className="step-number">3</div>
                            <span>Review</span>
                        </div>
                    </div>
                </div>

                <div className="checkout-grid">
                    <div className="checkout-form">
                        <form onSubmit={handleSubmit}>
                            {step === 1 && (
                                <div className="form-section">
                                    <h2 className="section-title">Shipping Information</h2>

                                    <div className="input-group">
                                        <label className="input-label">Email Address</label>
                                        <input
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleInputChange}
                                            className="input-field"
                                            required
                                        />
                                    </div>

                                    <div className="input-row">
                                        <div className="input-group">
                                            <label className="input-label">First Name</label>
                                            <input
                                                type="text"
                                                name="firstName"
                                                value={formData.firstName}
                                                onChange={handleInputChange}
                                                className="input-field"
                                                required
                                            />
                                        </div>
                                        <div className="input-group">
                                            <label className="input-label">Last Name</label>
                                            <input
                                                type="text"
                                                name="lastName"
                                                value={formData.lastName}
                                                onChange={handleInputChange}
                                                className="input-field"
                                                required
                                            />
                                        </div>
                                    </div>

                                    <div className="input-group">
                                        <label className="input-label">Address</label>
                                        <input
                                            type="text"
                                            name="address"
                                            value={formData.address}
                                            onChange={handleInputChange}
                                            className="input-field"
                                            required
                                        />
                                    </div>

                                    <div className="input-row">
                                        <div className="input-group">
                                            <label className="input-label">City</label>
                                            <input
                                                type="text"
                                                name="city"
                                                value={formData.city}
                                                onChange={handleInputChange}
                                                className="input-field"
                                                required
                                            />
                                        </div>
                                        <div className="input-group">
                                            <label className="input-label">State</label>
                                            <input
                                                type="text"
                                                name="state"
                                                value={formData.state}
                                                onChange={handleInputChange}
                                                className="input-field"
                                                required
                                            />
                                        </div>
                                        <div className="input-group">
                                            <label className="input-label">ZIP Code</label>
                                            <input
                                                type="text"
                                                name="zipCode"
                                                value={formData.zipCode}
                                                onChange={handleInputChange}
                                                className="input-field"
                                                required
                                            />
                                        </div>
                                    </div>

                                    <button
                                        type="button"
                                        onClick={() => setStep(2)}
                                        className="btn btn-primary btn-lg"
                                    >
                                        Continue to Payment
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                                            <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                    </button>
                                </div>
                            )}

                            {step === 2 && (
                                <div className="form-section">
                                    <h2 className="section-title">Payment Information</h2>

                                    <div className="input-group">
                                        <label className="input-label">Card Number</label>
                                        <input
                                            type="text"
                                            name="cardNumber"
                                            value={formData.cardNumber}
                                            onChange={handleInputChange}
                                            placeholder="1234 5678 9012 3456"
                                            className="input-field"
                                            required
                                        />
                                    </div>

                                    <div className="input-group">
                                        <label className="input-label">Cardholder Name</label>
                                        <input
                                            type="text"
                                            name="cardName"
                                            value={formData.cardName}
                                            onChange={handleInputChange}
                                            className="input-field"
                                            required
                                        />
                                    </div>

                                    <div className="input-row">
                                        <div className="input-group">
                                            <label className="input-label">Expiry Date</label>
                                            <input
                                                type="text"
                                                name="expiryDate"
                                                value={formData.expiryDate}
                                                onChange={handleInputChange}
                                                placeholder="MM/YY"
                                                className="input-field"
                                                required
                                            />
                                        </div>
                                        <div className="input-group">
                                            <label className="input-label">CVV</label>
                                            <input
                                                type="text"
                                                name="cvv"
                                                value={formData.cvv}
                                                onChange={handleInputChange}
                                                placeholder="123"
                                                className="input-field"
                                                required
                                            />
                                        </div>
                                    </div>

                                    <div className="form-actions">
                                        <button
                                            type="button"
                                            onClick={() => setStep(1)}
                                            className="btn btn-secondary"
                                        >
                                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                                                <path d="M19 12H5M12 19l-7-7 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                            Back
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setStep(3)}
                                            className="btn btn-primary btn-lg"
                                        >
                                            Review Order
                                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                                                <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                        </button>
                                    </div>
                                </div>
                            )}

                            {step === 3 && (
                                <div className="form-section">
                                    <h2 className="section-title">Review Your Order</h2>

                                    <div className="review-section">
                                        <h3>Shipping Address</h3>
                                        <p>
                                            {formData.firstName} {formData.lastName}<br />
                                            {formData.address}<br />
                                            {formData.city}, {formData.state} {formData.zipCode}<br />
                                            {formData.country}
                                        </p>
                                    </div>

                                    <div className="review-section">
                                        <h3>Payment Method</h3>
                                        <p>
                                            Card ending in {formData.cardNumber.slice(-4)}<br />
                                            {formData.cardName}
                                        </p>
                                    </div>

                                    <div className="form-actions">
                                        <button
                                            type="button"
                                            onClick={() => setStep(2)}
                                            className="btn btn-secondary"
                                        >
                                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                                                <path d="M19 12H5M12 19l-7-7 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                            Back
                                        </button>
                                        <button
                                            type="submit"
                                            className="btn btn-primary btn-lg"
                                        >
                                            Place Order
                                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                                                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                                <path d="M22 4L12 14.01l-3-3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                        </button>
                                    </div>
                                </div>
                            )}
                        </form>
                    </div>

                    <div className="order-summary">
                        <div className="summary-card card">
                            <h2 className="summary-title">Order Summary</h2>

                            <div className="order-items">
                                {cartItems.map((item) => (
                                    <div key={item.id} className="order-item">
                                        <img src={item.image} alt={item.name} />
                                        <div className="order-item-details">
                                            <div className="order-item-name">{item.name}</div>
                                            <div className="order-item-quantity">Qty: {item.quantity}</div>
                                        </div>
                                        <div className="order-item-price">
                                            ${(item.price * item.quantity).toFixed(2)}
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="summary-divider"></div>

                            <div className="summary-row">
                                <span>Subtotal</span>
                                <span>${subtotal.toFixed(2)}</span>
                            </div>

                            <div className="summary-row">
                                <span>Shipping</span>
                                <span>{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span>
                            </div>

                            <div className="summary-row">
                                <span>Tax</span>
                                <span>${tax.toFixed(2)}</span>
                            </div>

                            <div className="summary-divider"></div>

                            <div className="summary-row summary-total">
                                <span>Total</span>
                                <span>${total.toFixed(2)}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Checkout;
