# 🍴 Food Flow - Customer Frontend (React + Vite + Tailwind CSS)

A modern, feature-rich customer-facing web application for food ordering and delivery. Built with React 19, Vite, and Tailwind CSS, this responsive frontend provides an exceptional user experience with smooth animations, real-time updates, skeleton loading states, and seamless integration with the Food Flow backend API. Perfect for restaurants, cloud kitchens, and food delivery platforms.

## 📋 Project Overview

**Food Flow Frontend** is the customer-facing application where users can:
- Browse a beautiful food catalog with 32+ menu items across 8 categories
- Search and filter food items by category, name, or description
- Add items to cart and manage quantities
- Save favorite dishes for quick reordering
- Place orders with secure Stripe payment integration
- Track order status in real-time with visual progress indicators
- Manage user profile with avatar uploads
- View complete order history with detailed information

The application features a modern design with gradient backgrounds, smooth animations, skeleton loading states, and mobile-first responsive layouts. Built for performance with code splitting, lazy loading, and optimized bundle sizes.

## 🚀 Features

### 🏠 **Home Page**

- **Hero Section** with animated elements and statistics
- **Food Categories** with interactive menu navigation
- **Top Dishes** display with pagination
- **Mobile App Promotion** with phone mockup and feature carousel
- **Testimonials** and customer reviews
- **Modern Footer** with gradient background and social links

### 🔐 **Authentication**

- **Login/Register Modal** with form validation
- **JWT Token Management** with localStorage persistence
- **Protected Routes** for authenticated users
- **User Profile** management with avatar upload

### 🛒 **Shopping Experience**

- **Food Display** with category filtering and pagination
- **Food Cards** with modern design, favorites, and quick view
- **Add to Cart** functionality with quantity management
- **Favorites System** to save preferred items
- **Search Functionality** across all food items

### 🛍️ **Cart & Checkout**

- **Modern Cart Page** with item management
- **Promo Code System** for discounts
- **Order Summary** with detailed pricing
- **Secure Checkout** with Stripe integration
- **Delivery Information** form with validation

### 📦 **Order Management**

- **My Orders Page** with sophisticated design matching Next.js version
- **Statistics Cards** showing Total Spent, Processing, Delivered, Cancelled orders
- **Order Timeline** with visual progress indicators
- **Filter System** (All, Food Processing, Out for Delivery, Delivered, Cancelled)
- **Expandable Order Details** with:
  - Complete delivery address
  - Order items with real food images
  - Order timeline visualization
  - Reorder and tracking functionality
- **Smart Pagination** with previous/next navigation
- **Real-time Order Status** updates

### 🎨 **UI/UX Features**

- **Responsive Design** for all screen sizes
- **Skeleton Loading** for better user experience
- **Smooth Animations** and hover effects
- **Toast Notifications** for user feedback
- **Scroll to Top** on route navigation
- **Modern Gradients** and shadow effects
- **Interactive Elements** with proper feedback

## 🛠️ Technologies & Dependencies

### Core Technologies
- **React 19.1.1** - Latest React with modern hooks and features
- **Vite 7.1.7** - Next-generation frontend build tool (lightning fast)
- **React Router DOM 7.9.4** - Client-side routing and navigation
- **Tailwind CSS 4.1.14** - Utility-first CSS framework

### State Management & API
- **Context API** - Global state management (StoreContext)
- **Axios 1.12.2** - Promise-based HTTP client for API calls
- **localStorage** - Persistent token and cart storage

### UI/UX Libraries
- **React Toastify 11.0.5** - Beautiful toast notifications
- **React Loading Skeleton 3.5.0** - Elegant loading placeholders
- **Custom Animations** - CSS keyframes and transitions

### Development Tools
- **ESLint 9.36.0** - Code linting and quality
- **PostCSS 8.5.6** - CSS transformations
- **Autoprefixer 10.4.21** - Automatic vendor prefixes
- **@vitejs/plugin-react 5.0.4** - React Fast Refresh support

## 📁 Project Structure

```
frontend/
├── public/                 # Static assets
│   ├── food_*.png         # Food item images (32 items)
│   ├── menu_*.png         # Category menu images
│   ├── logo.png           # App logo
│   ├── header_img.png     # Hero background
│   └── *.png              # Various icons and images
├── src/
│   ├── components/        # Reusable components
│   │   ├── Navbar.jsx     # Navigation with dropdown
│   │   ├── Footer.jsx     # Modern footer with gradients
│   │   ├── Header.jsx     # Hero section with animations
│   │   ├── FoodDisplay.jsx # Food grid with pagination
│   │   ├── Food_Item.jsx  # Individual food card
│   │   ├── LoginPop.jsx   # Authentication modal
│   │   ├── MobileApp.jsx  # App promotion section
│   │   ├── Features.jsx   # Features showcase
│   │   ├── Testimonials.jsx # Customer reviews
│   │   ├── ProductPopup.jsx # Quick view modal
│   │   ├── OrderHistoryPanel.jsx # Order management
│   │   ├── SearchBar.jsx  # Search functionality
│   │   ├── Avatar.jsx     # User avatar component
│   │   ├── SkeletonCard.jsx # Loading skeleton
│   │   ├── OrderSkeleton.jsx # Order loading states
│   │   └── ScrollToTop.jsx # Auto scroll component
│   ├── pages/             # Page components
│   │   ├── Home.jsx       # Landing page
│   │   ├── Search.jsx     # Search results
│   │   ├── Cart.jsx       # Shopping cart
│   │   ├── PlaceOrder.jsx # Checkout process
│   │   ├── MyOrders.jsx   # Order history (matches Next.js design)
│   │   ├── Verify.jsx     # Payment verification
│   │   ├── Profile.jsx    # User profile
│   │   ├── About.jsx      # About page
│   │   └── Contact.jsx    # Contact page
│   ├── context/           # State management
│   │   └── StoreContext.jsx # Global app state
│   ├── assets/            # Local assets
│   ├── App.jsx            # Main app component
│   ├── main.jsx           # App entry point
│   └── index.css          # Global styles with animations
├── package.json           # Dependencies and scripts
├── vite.config.js         # Vite configuration
├── tailwind.config.js     # Tailwind configuration
└── README.md              # This file
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Backend server running on port 4000

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd frontend
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Environment Setup**
   Create a `.env` file in the frontend directory:

   ```env
   VITE_BACKEND_URL=http://localhost:4000
   ```

4. **Start development server**

   ```bash
   npm run dev
   ```

5. **Build for production**

   ```bash
   npm run build
   ```

6. **Preview production build**
   ```bash
   npm run preview
   ```

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🎨 Styling & Design

### **Design System**

- **Primary Color**: #ff6b6b (Tomato red)
- **Secondary Colors**: Purple, Green, Orange gradients
- **Typography**: Poppins font family
- **Shadows**: Layered shadow system
- **Animations**: Smooth transitions and hover effects

### **Responsive Breakpoints**

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

### **Key Design Features**

- **Gradient Backgrounds** for visual appeal
- **Rounded Corners** (12px, 16px, 24px)
- **Shadow Layers** for depth
- **Hover Animations** for interactivity
- **Loading States** with skeleton screens

## 🔗 API Integration

The frontend communicates with the backend through RESTful APIs:

### **Authentication Endpoints**

- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/user-data` - Get user profile

### **Food Endpoints**

- `GET /api/food/get` - Get all food items
- `POST /api/food/add` - Add new food item (admin)
- `DELETE /api/food/remove` - Remove food item (admin)

### **Cart Endpoints**

- `GET /api/cart/get` - Get user cart
- `POST /api/cart/add` - Add item to cart
- `PUT /api/cart/remove` - Remove item from cart

### **Order Endpoints**

- `POST /api/order/place` - Place new order
- `GET /api/order/user-orders` - Get user orders
- `POST /api/order/verify` - Verify payment

### **Favorites Endpoints**

- `GET /api/favorites/get` - Get user favorites
- `POST /api/favorites/add` - Add to favorites
- `DELETE /api/favorites/remove` - Remove from favorites

## 🔒 Authentication Flow

1. **User Registration/Login** through modal
2. **JWT Token** stored in localStorage
3. **Token Validation** on protected routes
4. **Automatic Logout** on token expiration
5. **User Data Fetching** on app initialization

## 📱 Mobile Responsiveness

- **Mobile-First Design** approach
- **Touch-Friendly** buttons and interactions
- **Optimized Images** for different screen sizes
- **Collapsible Navigation** for mobile devices
- **Swipe Gestures** for carousels

## 🚀 Performance Optimizations

- **Lazy Loading** for images
- **Code Splitting** with React Router
- **Skeleton Loading** for better perceived performance
- **Optimized Bundle Size** with Vite
- **Image Optimization** with proper formats
- **Caching Strategy** for API responses

## 🎯 Key Features Matching Next.js Design

The React frontend has been carefully crafted to match the Next.js version exactly:

### **MyOrders Page**

- ✅ **Statistics Cards** with gradient backgrounds
- ✅ **Order Timeline** with visual progress indicators
- ✅ **Filter Tabs** (All, Food Processing, Out for Delivery, etc.)
- ✅ **Real Food Images** in order summaries and details
- ✅ **Expandable Order Cards** with complete information
- ✅ **Smart Pagination** with previous/next navigation
- ✅ **Skeleton Loading** for all components

### **Cart Page**

- ✅ **Modern Design** with promo codes and order summary
- ✅ **Item Management** with quantity controls
- ✅ **Price Calculations** with taxes and delivery fees

### **Checkout Process**

- ✅ **Multi-Step Form** with progress indicators
- ✅ **Address Validation** and form handling
- ✅ **Payment Integration** with Stripe
- ✅ **Order Confirmation** with success/failure states

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🎯 Key Features Summary

✅ **Modern UI/UX** - Gradient designs, smooth animations, hover effects  
✅ **Responsive Design** - Mobile-first approach, works on all devices  
✅ **Authentication** - Secure JWT-based login/register with modal  
✅ **Food Catalog** - 32+ items across 8 categories with search/filter  
✅ **Shopping Cart** - Real-time cart management with promo codes  
✅ **Favorites** - Save and quick-access favorite dishes  
✅ **Order Tracking** - Visual timeline with status updates  
✅ **Stripe Payments** - Secure checkout and payment verification  
✅ **Skeleton Loading** - Better perceived performance  
✅ **Profile Management** - User data and avatar uploads  
✅ **Toast Notifications** - Real-time feedback for all actions  
✅ **SEO Friendly** - Proper meta tags and semantic HTML

## 👨‍💻 Author

**Ahmed Mohamed**

- GitHub: [@AhmedMohamed](https://github.com/ahmed1492)
- LinkedIn: [Ahmed Mohamed](https://www.linkedin.com/in/ahmed-mohamed-8a8619259/)

## © Copyright

© 2024 Ahmed Mohamed. All Rights Reserved.

This project was created by Ahmed Mohamed as a full-stack food delivery application demonstration.

---

## 🙏 Acknowledgments

- **React Team** for the amazing framework
- **Vite Team** for the fast build tool
- **Tailwind CSS** for the utility-first CSS framework
- **Food Images** from various sources for demonstration

---

**Made with ❤️ by Ahmed Mohamed**
