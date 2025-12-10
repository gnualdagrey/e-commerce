# LuxeShop - Premium E-Commerce Website

A comprehensive, modern e-commerce website built with React.js featuring a stunning dark theme design, smooth animations, and complete shopping functionality.

## 🌟 Features

### Pages Included
- **Home Page** - Hero section, featured products, features showcase, and call-to-action
- **Product Listing Page** - Filterable product grid with category and price filters
- **Product Detail Page** - Detailed product information with image gallery and reviews
- **Shopping Cart** - Full cart management with quantity controls and order summary
- **Checkout Page** - Multi-step checkout process with shipping and payment forms
- **User Account Page** - Login/signup, profile management, and order history

### Key Functionality
- ✅ Shopping cart with localStorage persistence
- ✅ User authentication system
- ✅ Product filtering and sorting
- ✅ Responsive design for all devices
- ✅ Smooth animations and transitions
- ✅ Modern glassmorphism UI effects
- ✅ SEO-optimized with proper meta tags

## 🎨 Design Features

- **Premium Dark Theme** - Carefully crafted color palette with vibrant gradients
- **Modern Typography** - Inter and Outfit fonts from Google Fonts
- **Glassmorphism Effects** - Backdrop blur and transparency effects
- **Smooth Animations** - CSS animations and transitions throughout
- **Responsive Layout** - Mobile-first design that works on all screen sizes
- **Micro-interactions** - Hover effects, button animations, and loading states

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd e-commerce
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit:
```
http://localhost:5173
```

## 📁 Project Structure

```
e-commerce/
├── src/
│   ├── components/          # Reusable components
│   │   ├── Header.jsx
│   │   ├── Header.css
│   │   ├── Footer.jsx
│   │   └── Footer.css
│   ├── pages/              # Page components
│   │   ├── Home.jsx
│   │   ├── Home.css
│   │   ├── Products.jsx
│   │   ├── Products.css
│   │   ├── ProductDetail.jsx
│   │   ├── ProductDetail.css
│   │   ├── Cart.jsx
│   │   ├── Cart.css
│   │   ├── Checkout.jsx
│   │   ├── Checkout.css
│   │   ├── Account.jsx
│   │   └── Account.css
│   ├── context/            # React Context
│   │   └── CartContext.jsx
│   ├── data/               # Mock data
│   │   └── products.js
│   ├── App.jsx             # Main app component
│   ├── App.css
│   ├── main.jsx            # Entry point
│   └── index.css           # Global styles & design system
├── index.html
├── package.json
└── README.md
```

## 🛠️ Technologies Used

- **React.js** - UI library
- **React Router DOM** - Client-side routing
- **Vite** - Build tool and dev server
- **CSS3** - Styling with custom properties
- **LocalStorage API** - Data persistence

## 🎯 Features Breakdown

### Home Page
- Eye-catching hero section with gradient backgrounds
- Statistics showcase
- Feature cards with icons
- Featured products grid
- Call-to-action section

### Product Listing
- Category filtering
- Price range slider
- Sort by multiple criteria
- Product cards with hover effects
- Responsive grid layout

### Product Detail
- Image gallery with thumbnails
- Product information and features
- Star ratings and reviews
- Quantity selector
- Add to cart functionality
- Related products section

### Shopping Cart
- Item list with images
- Quantity controls
- Remove items
- Order summary with calculations
- Free shipping threshold indicator
- Empty cart state

### Checkout
- Multi-step process (Shipping → Payment → Review)
- Form validation
- Order summary sidebar
- Progress indicator
- Responsive forms

### User Account
- Login/Signup forms with tabs
- Profile management
- Order history
- Success notifications
- User avatar

## 🎨 Design System

The project uses a comprehensive design system defined in `index.css`:

- **Color Palette** - HSL-based colors for easy customization
- **Typography Scale** - Responsive font sizes using clamp()
- **Spacing System** - Consistent spacing variables
- **Component Styles** - Reusable button, card, and input styles
- **Animations** - Pre-defined animations for common effects

## 📱 Responsive Design

The website is fully responsive with breakpoints at:
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## 🔧 Customization

### Changing Colors
Edit the CSS variables in `src/index.css`:
```css
:root {
  --color-primary: hsl(280, 85%, 60%);
  --color-secondary: hsl(200, 90%, 55%);
  /* ... more colors */
}
```

### Adding Products
Edit `src/data/products.js` to add or modify products.

### Modifying Routes
Edit `src/App.jsx` to add or change routes.

## 🚀 Building for Production

```bash
npm run build
```

The optimized production build will be in the `dist/` folder.

## 📄 License

This project is open source and available for educational purposes.

## 👨‍💻 Author

Created with ❤️ using React.js and modern web technologies.

---

**Note**: This is a demonstration project. For production use, you would need to:
- Connect to a real backend API
- Implement actual payment processing
- Add proper authentication with JWT tokens
- Set up a database for products and orders
- Implement proper error handling
- Add automated testing
