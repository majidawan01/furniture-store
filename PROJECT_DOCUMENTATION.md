# LUXE FURNISH - Premium Furniture E-commerce Website

A modern, fully responsive furniture e-commerce website built with React, Tailwind CSS, Framer Motion, and Lucide Icons. Features a minimalist design with a sophisticated color palette (Soft Beige, Charcoal Grey, and Wood Brown accents).

## 🎯 Project Overview

LUXE FURNISH is a complete furniture e-commerce solution offering:
- **Home Page** with hero section and featured products
- **Product Listing** with advanced filtering and sorting
- **Product Details** with image gallery and specifications
- **User Authentication** (Login, SignUp, Forgot Password)
- **Shopping Cart** with quantity management
- **Multi-step Checkout** (Shipping, Payment, Confirmation)
- **Notification System** for order updates
- **Responsive Design** across all devices

## 📁 Project Structure

```
furniture_store/
├── public/
│   ├── index.html
│   ├── manifest.json
│   └── robots.txt
├── src/
│   ├── components/
│   │   ├── Navbar.jsx              # Sticky navigation with cart drawer
│   │   ├── Hero.jsx                # Hero section with CTA
│   │   ├── CategorySection.jsx      # Category cards grid
│   │   ├── ProductList.jsx          # Featured products display
│   │   ├── ProductCard.jsx          # Individual product card with animations
│   │   ├── CartPage.jsx             # Shopping cart page
│   │   ├── Checkout.jsx             # Multi-step checkout flow
│   │   ├── Footer.jsx               # Footer with social links
│   │   └── NotificationSystem.jsx   # Toast notifications
│   ├── pages/
│   │   ├── Login.jsx                # Login page
│   │   ├── SignUp.jsx               # Sign up page with 2-step form
│   │   ├── ForgotPassword.jsx        # Password recovery
│   │   ├── ProductDetail.jsx         # Single product page
│   │   └── ProductListing.jsx        # Product grid with filters
│   ├── context/
│   │   └── CartContext.js           # Global cart state management
│   ├── data/
│   │   └── products.js              # Product database & categories
│   ├── App.js                       # Main app with routes
│   ├── App.css                      # Component-specific styles
│   ├── index.css                    # Global styles & animations
│   ├── index.js                     # React entry point
│   └── setupTests.js                # Test setup
├── package.json
├── tailwind.config.js               # Tailwind customization
├── postcss.config.js                # PostCSS configuration
└── README.md                        # This file
```

## 🎨 Design System

### Color Palette
- **Primary:** Amber-700 (#b45309)
- **Accent Beige:** #F3E8D8
- **Charcoal Grey:** #2C3E50
- **Wood Brown:** #8B6F47
- **Cream:** #FDFCFB

### Typography
- **Headings:** Serif font (Georgia)
- **Body:** Sans-serif font (Inter)
- **Sizes:** Responsive scaling for all devices

### Animations
- Framer Motion for interactive components
- Custom CSS animations for transitions
- Smooth page transitions
- Hover effects on product cards

## 🚀 Key Features

### 🏠 Home Page
- **Hero Section:** High-impact banner with CTA buttons
- **Category Cards:** Browse by furniture type (Chairs, Tables, Sofas, Beds)
- **Featured Products:** Grid of 8 premium products
- **Newsletter Signup:** Email collection in footer
- **Trust Badges:** Free delivery, warranty info

### 🛍️ Product Listing
- **Grid Layout:** Responsive product showcase
- **Sidebar Filters:**
  - Category selection
  - Price range slider
  - Material filter (Wood, Metal, Leather, etc.)
  - Color filter
- **Sorting Options:** Price, Rating, Newest
- **Mobile Responsive:** Collapsible filters on mobile
- **Product Count:** Real-time count of results

### 📦 Product Detail Page
- **Image Gallery:** Multiple product images with navigation
- **Product Information:** Material, dimensions, color, availability
- **Pricing:** Original price, sale price, discount percentage
- **Ratings & Reviews:** Star rating and review count
- **Quantity Selector:** Add to cart with quantity control
- **Related Features:** Free delivery, warranty, return policy
- **Wishlist:** Heart icon to save favorites

### 🛒 Shopping Cart
- **Item Management:** Add, remove, update quantities
- **Price Breakdown:** Subtotal, shipping, tax, total
- **Promo Code:** Discount code input
- **Order Summary:** Sticky sidebar with totals
- **Free Shipping:** Threshold-based offer (>Rs. 5000)
- **Empty State:** Call to action when cart is empty

### 💳 Checkout (Multi-Step)
**Step 1: Shipping Address**
- Personal information (Name, Email, Phone)
- Complete address with validation
- City, state, zip code fields

**Step 2: Payment Method**
- Cash on Delivery (COD) option
- Credit/Debit card payment
- Card details input (Card holder, number, expiry, CVV)

**Step 3: Review & Confirm**
- Summary of all order details
- Edit options for each section
- Final confirmation button
- Order placed confirmation modal

### 🔐 Authentication
- **Login:** Email and password with validation
- **Sign Up:** 2-step form (Personal info → Password setup)
- **Forgot Password:** Email recovery flow
- **Form Validation:** Real-time error messages
- **Password Visibility:** Toggle to show/hide password
- **Social Login:** Google sign-in option

### 📢 Notification System
- **Toast Notifications:** For user actions
- **Success/Error States:** Color-coded messages
- **Auto-dismiss:** 3-second timeout
- **Fixed Position:** Always visible to user

### 📱 Navigation & Layout
- **Sticky Navbar:** Always accessible with cart count
- **Mobile Menu:** Responsive hamburger menu
- **Search Bar:** Furniture search functionality
- **Responsive Grid:** Adapts to mobile, tablet, desktop
- **Footer:** Complete with links, social media, contact info

## 💻 Technologies Used

### Frontend Framework
- **React 19.2.5** - UI library
- **React Router DOM 7.14.1** - Client-side routing

### Styling
- **Tailwind CSS** - Utility-first CSS framework
- **PostCSS** - CSS processing
- **Lucide React 1.8.0** - Icon library

### Animations
- **Framer Motion 11.0.3** - Motion library for React

### Development
- **React Scripts 5.0.1** - Build and test scripts
- **Testing Library** - Component testing

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation Steps

1. **Navigate to project directory:**
   ```bash
   cd furniture_store
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```
   This will install all required packages including:
   - Framer Motion (for animations)
   - React Router (for navigation)
   - Tailwind CSS (for styling)
   - Lucide Icons (for icons)

3. **Start development server:**
   ```bash
   npm start
   ```
   The application will open at `http://localhost:3000`

4. **Build for production:**
   ```bash
   npm run build
   ```

5. **Run tests:**
   ```bash
   npm test
   ```

## 📊 Product Data Structure

Each product contains:
```javascript
{
  id: 1,
  name: 'Modern Lounge Chair',
  category: 'Chair',
  subcategory: 'Lounge',
  price: 8999,
  originalPrice: 12999,
  image: '🪑',
  images: ['🪑', '🪑', '🪑'],
  description: 'Product description...',
  material: 'Fabric + Wood Frame',
  dimensions: '82cm W x 90cm D x 85cm H',
  color: 'Charcoal Grey',
  rating: 4.8,
  reviews: 156,
  inStock: true,
  featured: true
}
```

## 🔄 State Management

### CartContext
Located in `src/context/CartContext.js`

**State:**
- `cart` - Array of items in cart
- `notifications` - Array of notification messages

**Functions:**
- `addToCart(product, quantity)` - Add item to cart
- `removeFromCart(id)` - Remove item from cart
- `updateQuantity(id, quantity)` - Update item quantity
- `clearCart()` - Empty the cart
- `getTotalPrice()` - Calculate total price
- `getTotalItems()` - Get total quantity
- `addNotification(message, type)` - Show notification

## 🎯 Routing

| Route | Component | Description |
|-------|-----------|-------------|
| `/` | Home | Home page with hero and products |
| `/products` | ProductListing | All products with filters |
| `/product/:id` | ProductDetail | Single product details |
| `/cart` | CartPage | Shopping cart |
| `/checkout` | Checkout | Multi-step checkout |
| `/login` | Login | User login |
| `/signup` | SignUp | User registration |
| `/forgot-password` | ForgotPassword | Password recovery |

## 🎨 Customization

### Colors
Edit colors in `tailwind.config.js` under `theme.extend.colors`

### Fonts
Modify font families in `tailwind.config.js` under `theme.extend.fontFamily`

### Animations
Add custom animations in `src/index.css` or `tailwind.config.js`

### Products Data
Add/edit products in `src/data/products.js`

## 📱 Responsive Breakpoints

- **Mobile:** < 640px (sm)
- **Tablet:** 640px - 1024px (md, lg)
- **Desktop:** > 1024px (xl, 2xl)

All components are mobile-first and fully responsive.

## 🔒 Features Highlights

✅ Full-stack e-commerce functionality
✅ Minimalist & professional design
✅ Smooth animations with Framer Motion
✅ Advanced product filtering & sorting
✅ Multi-step checkout process
✅ User authentication pages
✅ Responsive design (mobile, tablet, desktop)
✅ Shopping cart with quantity management
✅ Toast notification system
✅ Wishlist functionality
✅ Order confirmation
✅ Price calculations with tax & shipping

## 📈 Future Enhancements

- [ ] Real backend API integration
- [ ] User accounts & order history
- [ ] Product reviews & ratings
- [ ] Payment gateway integration
- [ ] Inventory management
- [ ] Analytics dashboard
- [ ] Email notifications
- [ ] Product recommendations
- [ ] Live chat support
- [ ] Admin dashboard

## 🤝 Contributing

Feel free to fork and submit pull requests for any improvements.

## 📝 License

This project is open source and available under the MIT License.

## 📞 Support

For issues or questions, please create an issue in the repository.

---

**Built with ❤️ by the LUXE FURNISH team**

Happy coding! 🚀
