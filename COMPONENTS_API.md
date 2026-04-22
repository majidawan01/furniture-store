# 📚 Components API Reference

## Components Overview

### 🧭 Navigation Components

#### Navbar.jsx
Sticky navigation bar with cart drawer and responsive mobile menu.

**Features:**
- Sticky positioning (z-50)
- Search bar (desktop only)
- Cart drawer slide-out
- Notifications bell
- User login/logout
- Mobile hamburger menu

**Props:** None (uses Context)

**Example Usage:**
```jsx
<Navbar />
```

---

#### Footer.jsx
Complete footer with newsletter subscription, links, and social media.

**Features:**
- Newsletter subscription
- Quick links section
- Category links
- Contact information
- Social media icons
- Copyright info

**Props:** None

**Example Usage:**
```jsx
<Footer />
```

---

### 📄 Page Components

#### Hero.jsx
Hero section with CTA buttons and feature cards.

**Features:**
- Full-width banner
- Animated background
- Dual CTA buttons
- Trust badges
- Responsive layout

**Props:** None

**Example Usage:**
```jsx
<Hero />
```

---

#### CategorySection.jsx
Cards for browsing by furniture category.

**Features:**
- 4 main categories (Chairs, Tables, Sofas, Beds)
- Hover animations
- Click navigation to products
- Responsive grid

**Props:** None

**Example Usage:**
```jsx
<CategorySection />
```

---

#### ProductList.jsx
Featured products grid display.

**Features:**
- Shows 8 featured products
- Staggered animations
- "View All" button
- Responsive grid layout

**Props:** None

**Example Usage:**
```jsx
<ProductList />
```

---

### 🛍️ Product Components

#### ProductCard.jsx
Individual product card with animations and quick add.

**Props:**
```javascript
{
  product: {
    id: number,
    name: string,
    price: number,
    originalPrice: number,
    image: string,
    rating: number,
    reviews: number,
    inStock: boolean,
    category: string,
    material: string,
    color: string,
    dimensions: string
  }
}
```

**Features:**
- Hover animations
- Quick add to cart
- Wishlist toggle
- Discount badge
- Rating display
- Stock status

**Example Usage:**
```jsx
<ProductCard product={product} />
```

---

### 📦 Cart & Checkout

#### CartPage.jsx
Full shopping cart page with order summary.

**Features:**
- Item list with thumbnails
- Quantity adjustment
- Remove items
- Promo code input
- Automated calculations
- Sticky order summary

**Props:** None (uses Context)

**Example Usage:**
```jsx
<CartPage />
```

---

#### Checkout.jsx
Multi-step checkout process (3 steps).

**Features:**
- Step 1: Shipping address
- Step 2: Payment method
- Step 3: Order review
- Form validation
- Order confirmation
- Progress tracker

**Props:** None (uses Context)

**Example Usage:**
```jsx
<Checkout />
```

---

### 🔐 Authentication

#### Login.jsx
User login page.

**Features:**
- Email & password fields
- Show/hide password toggle
- Remember me checkbox
- Forgot password link
- Social login option
- Form validation

**Props:** None (uses Router)

**Example Usage:**
```jsx
<Route path="/login" element={<Login />} />
```

---

#### SignUp.jsx
User registration with 2-step form.

**Step 1:**
- Full name
- Email
- Phone number

**Step 2:**
- Password
- Confirm password
- Terms agreement

**Props:** None (uses Router)

**Example Usage:**
```jsx
<Route path="/signup" element={<SignUp />} />
```

---

#### ForgotPassword.jsx
Password recovery flow.

**Features:**
- Email input
- Reset link sent confirmation
- Email display verification
- Return to login option

**Props:** None (uses Router)

**Example Usage:**
```jsx
<Route path="/forgot-password" element={<ForgotPassword />} />
```

---

### 📋 Product Pages

#### ProductListing.jsx
Product grid with advanced filtering and sorting.

**Filters:**
- Category selection
- Price range slider
- Material filter
- Color filter

**Sorting Options:**
- Featured
- Price (Low to High)
- Price (High to Low)
- Newest
- Highest Rated

**Features:**
- Responsive grid
- Mobile filter drawer
- Real-time results
- Empty state handling

**Props:** None (uses Router & Context)

**Example Usage:**
```jsx
<Route path="/products" element={<ProductListing />} />
```

---

#### ProductDetail.jsx
Single product detail page.

**Features:**
- Image gallery with navigation
- Product specifications
- Price & discount display
- Ratings & reviews
- Quantity selector
- Add to cart
- Wishlist
- Info cards (shipping, warranty, returns)

**Props:** Uses `id` from URL params

**Example Usage:**
```jsx
<Route path="/product/:id" element={<ProductDetail />} />
```

---

### 🔔 Utility Components

#### NotificationSystem.jsx
Toast notification display system.

**Props:** None (uses Context)

**Shows:**
- Success messages (green)
- Error messages (red)
- Info messages (blue)

**Example Usage:**
```jsx
<NotificationSystem />
```

Auto-hides after 3 seconds.

---

## Context API Reference

### CartContext
Global state management for shopping cart.

**Initial State:**
```javascript
{
  cart: [],
  notifications: []
}
```

**Methods:**

#### addToCart(product, quantity)
Add item to cart or increase quantity.
```javascript
const { addToCart } = useCart();
addToCart(product, 1);
```

#### removeFromCart(id)
Remove item from cart.
```javascript
const { removeFromCart } = useCart();
removeFromCart(productId);
```

#### updateQuantity(id, quantity)
Update item quantity.
```javascript
const { updateQuantity } = useCart();
updateQuantity(productId, 3);
```

#### clearCart()
Empty entire cart.
```javascript
const { clearCart } = useCart();
clearCart();
```

#### getTotalPrice()
Get total price of all items.
```javascript
const { getTotalPrice } = useCart();
const total = getTotalPrice();
```

#### getTotalItems()
Get total quantity of items.
```javascript
const { getTotalItems } = useCart();
const count = getTotalItems();
```

#### addNotification(message, type)
Show notification toast.
```javascript
const { addNotification } = useCart();
addNotification('Item added!', 'success');
```

**Usage Example:**
```jsx
import { useCart } from '../context/CartContext';

export function MyComponent() {
  const { cart, addToCart, getTotalPrice } = useCart();
  
  return (
    // Your component JSX
  );
}
```

---

## Data Structure Reference

### Product Object
```javascript
{
  id: 1,
  name: 'Product Name',
  category: 'Chair',
  subcategory: 'Lounge',
  price: 8999,
  originalPrice: 12999,
  image: '🪑',
  images: ['🪑', '🪑', '🪑'],
  description: 'Product description',
  material: 'Fabric + Wood Frame',
  dimensions: '82cm W x 90cm D x 85cm H',
  color: 'Charcoal Grey',
  rating: 4.8,
  reviews: 156,
  inStock: true,
  featured: true
}
```

### Cart Item Object
```javascript
{
  ...product,
  quantity: 1,
  id: 'product-id-timestamp' // Unique cart item ID
}
```

### Notification Object
```javascript
{
  id: 1712345678,
  message: 'Item added to cart!',
  type: 'success' // 'success' | 'error' | 'info'
}
```

---

## Styling Classes

### Custom Utility Classes

#### Animation Classes
```css
.animate-fadeInUp      /* Fade in with upward motion */
.animate-slideInLeft   /* Slide in from left */
.animate-slideInRight  /* Slide in from right */
.animate-bounce-slow   /* Slow bounce animation */
.animate-glow          /* Glow effect animation */
```

#### Line Clamp
```css
.line-clamp-2 /* Truncate text to 2 lines */
```

---

## Icon Library (Lucide React)

### Common Icons Used
- `ShoppingCart` - Cart icon
- `Heart` - Wishlist icon
- `Search` - Search icon
- `User` - User icon
- `Bell` - Notifications icon
- `ChevronLeft/Right` - Navigation
- `MapPin` - Location
- `CreditCard` - Payment
- `Truck` - Shipping
- `CheckCircle` - Success
- `X` - Close
- `Menu` - Mobile menu
- `ArrowRight` - CTA

**Usage:**
```jsx
import { ShoppingCart, Heart } from 'lucide-react';

<ShoppingCart className="w-6 h-6" />
<Heart className="w-6 h-6" fill="red" />
```

---

## Best Practices

### When Creating New Components

1. **Use Consistent Props**
   ```jsx
   // Good
   <ProductCard product={product} onAddToCart={handleAdd} />
   
   // Avoid
   <ProductCard p={product} onAdd={handleAdd} />
   ```

2. **Use Context for Global State**
   ```jsx
   // Good
   const { cart } = useCart();
   
   // Avoid
   // Prop drilling through multiple components
   ```

3. **Add Animation to Interactive Elements**
   ```jsx
   import { motion } from 'framer-motion';
   
   <motion.button
     whileHover={{ scale: 1.05 }}
     whileTap={{ scale: 0.95 }}
   >
     Click Me
   </motion.button>
   ```

4. **Use TypeScript-like JSDoc Comments**
   ```jsx
   /**
    * ProductCard Component
    * @param {Object} product - Product data object
    * @returns {JSX.Element}
    */
   ```

---

## Troubleshooting

### Component Not Rendering
1. Check if route is correctly defined in App.js
2. Verify all imports are correct
3. Check browser console for errors

### Cart Context Not Working
1. Ensure CartProvider wraps entire app in App.js
2. Use useCart hook inside CartProvider
3. Check context initialization

### Styling Issues
1. Verify Tailwind classes are correct
2. Check for CSS conflicts
3. Clear browser cache

### Animation Not Working
1. Ensure Framer Motion is installed
2. Check motion component syntax
3. Verify animation prop names

---

## Performance Tips

1. **Use useMemo for expensive calculations**
2. **Lazy load images**
3. **Debounce search/filter inputs**
4. **Use React.memo for pure components**
5. **Minimize re-renders with proper state management**

---

For more details, see **PROJECT_DOCUMENTATION.md**

---

**Last Updated:** 2026-04-15
