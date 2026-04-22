# 🚀 LUXE FURNISH - Quick Start Guide

## Installation & Setup

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Start Development Server
```bash
npm start
```

The application will open at `http://localhost:3000`

---

## 📂 Key Files to Know

### Components
- `src/components/Navbar.jsx` - Navigation bar with cart
- `src/components/Footer.jsx` - Footer with links & social media
- `src/components/ProductCard.jsx` - Product display card
- `src/components/NotificationSystem.jsx` - Toast notifications

### Pages
- `src/pages/Login.jsx` - User login
- `src/pages/SignUp.jsx` - User registration  
- `src/pages/ProductDetail.jsx` - Single product view
- `src/pages/ProductListing.jsx` - All products with filters

### State Management
- `src/context/CartContext.js` - Global cart state

### Data
- `src/data/products.js` - Product database

---

## 🎯 Main Features

### ✅ Complete
- Home page with hero section
- Category browsing
- Product listing with filters & sorting
- Product detail page
- Shopping cart management
- Multi-step checkout
- Authentication pages
- Notification system
- Fully responsive design
- Smooth animations

---

## 🎨 Color Scheme

- **Primary (Amber):** #b45309
- **Dark (Charcoal):** #2C3E50
- **Light (Cream):** #FDFCFB
- **Accent (Wood):** #8B6F47

---

## 📱 Mobile First

All components are designed to be:
- ✓ Mobile responsive
- ✓ Tablet optimized
- ✓ Desktop enhanced
- ✓ Touch-friendly
- ✓ Accessible

---

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Hosting
- Netlify: Drag & drop the `build` folder
- Vercel: Connect Git repository
- GitHub Pages: Set homepage in package.json

---

## 🛠️ Customization

### Change Product Data
Edit `src/data/products.js`:
```javascript
export const products = [
  {
    id: 1,
    name: 'Your Product',
    price: 9999,
    // ... other fields
  }
];
```

### Add New Routes
Edit `src/App.js`:
```javascript
<Route path="/new-page" element={<NewPage />} />
```

### Modify Colors
Edit `tailwind.config.js`:
```javascript
colors: {
  'custom': '#FF5733'
}
```

---

## 📦 Dependencies

### Core
- react: 19.2.5
- react-dom: 19.2.5
- react-router-dom: 7.14.1

### Styling
- tailwindcss: Latest
- lucide-react: 1.8.0

### Animations
- framer-motion: 11.0.3

### Testing
- @testing-library/react: 16.3.2
- @testing-library/jest-dom: 6.9.1

---

## ⚠️ Important Notes

1. **Cart Persistence:** Currently cart resets on page refresh (to be fixed with localStorage)
2. **Authentication:** Auth pages are UI-only (no real auth system yet)
3. **Payment:** Payment methods are for UI demonstration
4. **Images:** Using emoji placeholders (replace with real images)

---

## 🆘 Troubleshooting

### Port Already in Use
```bash
npm start -- --port 3001
```

### Cache Issues
```bash
rm -rf node_modules package-lock.json
npm install
```

### Tailwind Not Working
```bash
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

---

## 📚 Learning Resources

- [React Documentation](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Framer Motion](https://www.framer.com/motion/)
- [React Router](https://reactrouter.com)
- [Lucide Icons](https://lucide.dev)

---

## 🎓 Next Steps

1. ✅ Install dependencies
2. ✅ Run development server
3. ✅ Explore all pages
4. ✅ Test responsive design
5. ✅ Customize products
6. ✅ Add real images
7. ✅ Integrate backend API
8. ✅ Deploy to production

---

## 💡 Tips

- Use browser DevTools to test responsive design
- Check console for any warnings or errors
- Use React DevTools extension for debugging
- Test on actual mobile devices
- Optimize images for web

---

**Happy Coding! 🚀**
