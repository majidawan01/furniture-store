# 🔧 Environment Setup & Configuration Guide

## System Requirements

### Minimum
- Node.js v14
- npm v6
- 2GB RAM
- 500MB disk space

### Recommended
- Node.js v18 LTS
- npm v8+
- 4GB+ RAM
- 1GB disk space

---

## Installation Steps

### Step 1: Verify Node.js Installation
```bash
node --version    # Should be v14 or higher
npm --version     # Should be v6 or higher
```

### Step 2: Navigate to Project
```bash
cd furniture_store
```

### Step 3: Install Dependencies
```bash
npm install
```

### Step 4: Start Development Server
```bash
npm start
```

### Step 5: Open Browser
Navigate to `http://localhost:3000`

---

## Available Scripts

### Development
```bash
npm start
# Runs the app in development mode
# Open http://localhost:3000 to view
# Auto-reloads on file changes
```

### Production Build
```bash
npm run build
# Builds the app for production
# Output in 'build' folder
# Optimized and minified
```

### Testing
```bash
npm test
# Runs test suite in watch mode
# Press 'a' to run all tests
```

### Eject (Not Recommended)
```bash
npm run eject
# Warning: This is a permanent action!
```

---

## Environment Variables (.env)

Create `.env` file in project root:

```env
# React App
REACT_APP_API_URL=http://localhost:3001
REACT_APP_ENVIRONMENT=development

# Optional API Keys
REACT_APP_STRIPE_KEY=pk_test_xxx
REACT_APP_GOOGLE_CLIENT_ID=xxx.apps.googleusercontent.com
```

Access in code:
```javascript
const apiUrl = process.env.REACT_APP_API_URL;
```

---

## Dependencies & Versions

### Core Dependencies
```json
{
  "react": "^19.2.5",
  "react-dom": "^19.2.5",
  "react-router-dom": "^7.14.1"
}
```

### Styling
```json
{
  "tailwindcss": "latest",
  "postcss": "latest",
  "autoprefixer": "latest"
}
```

### Animations & UI
```json
{
  "framer-motion": "^11.0.3",
  "lucide-react": "^1.8.0"
}
```

### Testing
```json
{
  "@testing-library/react": "^16.3.2",
  "@testing-library/jest-dom": "^6.9.1"
}
```

---

## Configuration Files

### package.json
Main configuration file with:
- Project metadata
- Dependencies list
- Script commands
- ESLint config
- Browser compatibility

### tailwind.config.js
Tailwind CSS configuration:
- Color palette
- Font families
- Custom animations
- Theme extensions

### postcss.config.js
PostCSS processing:
- Tailwind plugin
- Autoprefixer
- CSS optimization

### .gitignore
Ignored files:
- node_modules
- build
- .env
- .DS_Store

---

## Folder Structure Explained

```
src/
├── components/          # Reusable React components
├── pages/              # Full page components
├── context/            # Context API for state
├── data/              # Static data & databases
├── App.js             # Main app component
├── App.css            # Global styles
├── index.js           # Entry point
└── index.css          # Global CSS & animations

public/
├── index.html         # HTML template
├── manifest.json      # PWA manifest
└── robots.txt         # SEO robots file
```

---

## Debugging

### Enable React DevTools
1. Install React DevTools extension
2. Open DevTools (F12)
3. Go to "Components" tab
4. Inspect components
5. View props and state

### Console Debugging
```javascript
console.log('Variable:', variable);
console.error('Error message:', error);
console.warn('Warning message');
console.table(arrayOfObjects);
```

### Performance Profiling
1. Open DevTools
2. Go to "Profiler" tab
3. Click record
4. Interact with app
5. Analyze performance

---

## Deployment Guides

### Netlify

1. Connect GitHub repository
2. Set build command: `npm run build`
3. Set publish directory: `build`
4. Deploy!

**Or use CLI:**
```bash
npm install -g netlify-cli
netlify deploy --prod --dir=build
```

### Vercel

1. Import project from GitHub
2. Configure:
   - Framework: Create React App
   - Build command: `npm run build`
   - Output directory: `build`
3. Deploy!

**Or use CLI:**
```bash
npm i -g vercel
vercel
```

### GitHub Pages

1. Add to package.json:
```json
"homepage": "https://yourusername.github.io/furniture_store"
```

2. Install gh-pages:
```bash
npm install --save-dev gh-pages
```

3. Add to package.json scripts:
```json
"predeploy": "npm run build",
"deploy": "gh-pages -d build"
```

4. Deploy:
```bash
npm run deploy
```

### Self-hosted (Node.js server)

1. Build the app:
```bash
npm run build
```

2. Serve with Node:
```bash
npm install -g serve
serve -s build
```

3. Upload `build` folder to server
4. Configure server (Apache/Nginx)

---

## Performance Optimization

### Bundle Size
```bash
npm install -g source-map-explorer
source-map-explorer 'build/static/js/*.js'
```

### Code Splitting
```javascript
import { lazy, Suspense } from 'react';

const ProductDetail = lazy(() => import('./pages/ProductDetail'));

<Suspense fallback={<Loading />}>
  <ProductDetail />
</Suspense>
```

### Image Optimization
- Compress images before upload
- Use WebP format when possible
- Add responsive sizes with srcset
- Lazy load images below fold

### CSS Optimization
- Use Tailwind CSS purge
- Remove unused styles
- Minimize CSS
- Use CSS Grid/Flexbox

---

## Security Best Practices

### Environment Variables
- Never commit .env files
- Use .env.example for reference
- Keep sensitive data server-side

### HTTPS
- Enable HTTPS in production
- Use secure cookies
- Implement CORS properly

### Dependencies
```bash
# Check for vulnerabilities
npm audit

# Fix vulnerabilities
npm audit fix

# Update dependencies safely
npm update
```

### XSS Prevention
- Sanitize user input
- Use React's built-in XSS protection
- Never use dangerouslySetInnerHTML

---

## Troubleshooting

### Port 3000 Already in Use
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Mac/Linux
lsof -i :3000
kill -9 <PID>

# Or use different port
PORT=3001 npm start
```

### Module Not Found Error
```bash
# Clear node_modules
rm -rf node_modules package-lock.json

# Reinstall
npm install
```

### Tailwind Classes Not Applied
```bash
# Check tailwind.config.js content paths
# Clear browser cache
# Adjust JIT compiler settings
```

### Build Fails
```bash
# Check for console errors
# Clear build folder
rm -rf build

# Rebuild
npm run build
```

---

## Git Configuration

### Initialize Repository
```bash
git init
git add .
git commit -m "Initial commit: LUXE FURNISH project"
git branch main
git remote add origin <repository-url>
git push -u origin main
```

### Branch Strategy
```bash
# Feature branch
git checkout -b feature/new-feature
git commit -m "Add new feature"
git push origin feature/new-feature
git checkout main
git pull
git merge feature/new-feature
git push origin main

# Cleanup
git branch -d feature/new-feature
git push origin --delete feature/new-feature
```

---

## Development Tools Recommended

### Code Editor
- Visual Studio Code (recommended)
- WebStorm
- Sublime Text

### VS Code Extensions
- ES7+ React/Redux/React-Native snippets
- Tailwind CSS IntelliSense
- Prettier - Code formatter
- ESLint
- Thunder Client (API testing)

### Browser Extensions
- React DevTools
- Redux DevTools
- Vue DevTools
- Lighthouse

---

## Code Quality

### Prettier (Code Formatting)
```bash
npm install -D prettier
npx prettier --write "src/**/*.{js,jsx,css}"
```

### ESLint
```bash
npm install -D eslint
npx eslint src/**/*.{js,jsx}
```

### Pre-commit Hooks
```bash
npm install -D husky lint-staged
npx husky install
```

---

## Performance Metrics

### Lighthouse
1. Open DevTools
2. Go to "Lighthouse" tab
3. Click "Analyze page"
4. Review scores and recommendations

### Core Web Vitals
- Largest Contentful Paint (LCP): < 2.5s
- First Input Delay (FID): < 100ms
- Cumulative Layout Shift (CLS): < 0.1

---

## Continuous Integration/Deployment

### GitHub Actions Example
```yaml
name: Build and Deploy

on: [push]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '18'
      - run: npm install
      - run: npm run build
      - run: npm test
```

---

## Backup & Recovery

### Create Backup
```bash
git archive --format zip HEAD > backup.zip
```

### Recover from Backup
```bash
unzip backup.zip -d recovered
```

---

## Upgrading Dependencies

### Check for Updates
```bash
npm outdated
```

### Upgrade Specific Package
```bash
npm install package-name@latest
```

### Upgrade All Packages
```bash
npm update
```

### Major Version Upgrade
```bash
npm install react@latest
```

---

## Support & Resources

- [React Documentation](https://react.dev)
- [Tailwind CSS Docs](https://tailwindcss.com)
- [Framer Motion](https://www.framer.com/motion/)
- [Lucide Icons](https://lucide.dev)
- [React Router](https://reactrouter.com)

---

**Last Updated:** 2026-04-15
**Version:** 1.0.0
