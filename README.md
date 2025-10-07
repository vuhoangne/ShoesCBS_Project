# 👟 CYBERSOFT - Premium Sneakers E-Commerce

<div align="center">
  <img src="https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js" alt="Next.js" />
  <img src="https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React" />
</div>

<div align="center">
  <h3>🚀 Modern E-Commerce Platform for Premium Sneakers</h3>
  <p>Built with Next.js 14, TypeScript, and Tailwind CSS</p>
</div>

---

## ✨ Features

### 🛍️ **E-Commerce Core**
- **Product Collections**: Men, Women, Kids, Sport categories
- **Shopping Cart**: Add, remove, update quantities with persistent storage
- **Order Management**: Complete order history and tracking
- **Favorites System**: Save and manage favorite products
- **Quick View**: Preview products without leaving the page

### 🔐 **Authentication System**
- **User Registration & Login**: Secure authentication with localStorage
- **Profile Management**: Update personal information and preferences
- **Protected Routes**: Cart and profile access require authentication
- **Demo Account**: `demo@cybersoft.com` / `123456`

### 🎨 **Modern UI/UX**
- **Responsive Design**: Mobile-first approach with beautiful animations
- **Dark Theme Header**: Premium look with gradient effects
- **Interactive Elements**: Hover effects, transitions, and micro-interactions
- **Toast Notifications**: Real-time feedback for user actions
- **Loading States**: Smooth skeleton loading and hydration handling

### 🛒 **Shopping Experience**
- **Buy Now**: Quick purchase with instant cart addition
- **Add to Cart**: Standard e-commerce functionality
- **Checkout Process**: Complete order form with customer information
- **Order History**: Track all previous purchases
- **Persistent Cart**: Cart items saved across browser sessions

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm, yarn, or pnpm

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd shoes-shop

# Install dependencies
npm install
# or
yarn install
# or
pnpm install

# Run development server
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📁 Project Structure

```
shoes-shop/
├── app/                    # Next.js 14 App Router
│   ├── (pages)/           # Route groups
│   ├── globals.css        # Global styles
│   └── layout.tsx         # Root layout
├── components/            # Reusable UI components
│   ├── ui/               # Shadcn/ui components
│   ├── header.tsx        # Navigation header
│   ├── footer.tsx        # Site footer
│   ├── product-grid.tsx  # Product display grid
│   └── shopping-cart.tsx # Cart functionality
├── contexts/             # React Context providers
│   ├── auth-context.tsx  # Authentication state
│   ├── cart-context.tsx  # Shopping cart state
│   ├── order-context.tsx # Order management
│   └── favorites-context.tsx # Favorites system
├── hooks/                # Custom React hooks
├── utils/                # Utility functions
└── public/              # Static assets
```

---

## 🎯 Key Components

### 🔐 Authentication System
```typescript
// Login with demo account
Email: demo@cybersoft.com
Password: 123456
```

### 🛒 Shopping Cart
- **Persistent Storage**: Cart items saved in localStorage
- **Real-time Updates**: Instant quantity and total calculations
- **Checkout Flow**: Complete order processing

### 📱 Collections
- **Men's Collection**: Blue theme with professional styling
- **Women's Collection**: Pink/purple theme with elegant design
- **Kids Collection**: Colorful and playful interface
- **Sport Collection**: Green theme with performance focus

---

## 🎨 Design System

### Color Palette
- **Primary**: Orange to Red gradient (`from-orange-400 to-red-500`)
- **Secondary**: Purple to Blue gradient (`from-purple-600 to-blue-600`)
- **Success**: Green (`bg-green-500`)
- **Error**: Red (`bg-red-500`)
- **Warning**: Yellow (`bg-yellow-500`)

### Typography
- **Font**: Geist Sans (Primary), Geist Mono (Code)
- **Headings**: Bold, gradient text effects
- **Body**: Clean, readable typography

### Animations
- **Hover Effects**: Scale, rotate, and color transitions
- **Loading States**: Skeleton loading and pulse effects
- **Notifications**: Slide-in animations for toasts
- **Page Transitions**: Smooth fade-in effects

---

## 🔧 Technical Features

### State Management
- **React Context**: Global state for auth, cart, orders, favorites
- **localStorage**: Persistent data storage
- **Hydration Safe**: SSR-compatible state management

### Performance
- **Next.js 14**: App Router with server components
- **Image Optimization**: Next.js Image component
- **Code Splitting**: Automatic route-based splitting
- **Lazy Loading**: Components loaded on demand

### Security
- **Authentication Guards**: Protected routes and actions
- **Input Validation**: Form validation and sanitization
- **XSS Protection**: Safe HTML rendering

---

## 📱 Pages & Routes

| Route | Description | Auth Required |
|-------|-------------|---------------|
| `/` | Homepage with featured products | ❌ |
| `/men` | Men's sneaker collection | ❌ |
| `/women` | Women's sneaker collection | ❌ |
| `/kids` | Kids sneaker collection | ❌ |
| `/sport` | Sport sneaker collection | ❌ |
| `/cart` | Shopping cart and checkout | ✅ |
| `/profile` | User profile and order history | ✅ |
| `/login` | User authentication | ❌ |
| `/register` | User registration | ❌ |

---

## 🛠️ Development

### Available Scripts

```bash
# Development server
npm run dev

# Production build
npm run build

# Start production server
npm start

# Lint code
npm run lint

# Type checking
npm run type-check
```

### Environment Variables
```env
NODE_ENV=development  # or production
```

### Debug Tools (Development Only)
- **Debug Panel**: Click 🐛 icon in profile page
- **Console Commands**: `debugStorage()`, `resetSneakerStorage()`
- **Auth Status**: Real-time authentication monitoring

---

## 🎯 User Journey

### New User
1. **Browse Products** → View collections without account
2. **Try to Add to Cart** → Prompted to login/register
3. **Register Account** → Quick signup process
4. **Shop & Purchase** → Full e-commerce experience

### Returning User
1. **Auto Login** → Persistent authentication
2. **View Cart** → Saved items from previous session
3. **Order History** → Track previous purchases
4. **Favorites** → Saved favorite products

---

## 🚀 Deployment

### Vercel (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Other Platforms
- **Netlify**: Connect GitHub repository
- **Railway**: One-click deployment
- **Docker**: Use provided Dockerfile

---

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👨‍💻 Author

**CYBERSOFT Team**
- Website: [cybersoft.edu.vn](https://cybersoft.edu.vn)
- Email: info@cybersoft.edu.vn

---

<div align="center">
  <h3>🌟 Star this repo if you found it helpful!</h3>
  <p>Made with ❤️ by CYBERSOFT</p>
</div>