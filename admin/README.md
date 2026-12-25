# 🍴 Food Flow - Admin Panel (React + Vite + Tailwind CSS)

A powerful, intuitive admin dashboard for managing the Food Flow platform. Built with React 19, Vite, and Tailwind CSS, this admin panel provides restaurant owners and administrators with complete control over food items, orders, and business analytics. Features real-time order management, drag-and-drop image uploads, advanced filtering, and beautiful data visualizations.

## 📋 Project Overview

**Food Flow Admin Panel** is the management interface where administrators can:
- **Add New Food Items** - Upload images, set prices, descriptions, and categories
- **Manage Food Catalog** - View, search, filter, and delete menu items
- **Process Orders** - Real-time order tracking with status updates
- **View Analytics** - Statistics on orders, revenue, and delivery status
- **Update Order Status** - Change from Processing → Out for Delivery → Delivered
- **Search & Filter** - Quickly find orders by ID, customer name, or status

The admin panel features a modern, gradient-based design with smooth animations, skeleton loading states, and responsive layouts. Built for efficiency with instant feedback, optimistic updates, and keyboard shortcuts.

## 🚀 Key Features

### 📦 **Add Food Items**
- **Image Upload** with drag-and-drop preview
- **Form Validation** for all required fields
- **Category Selection** from 9 predefined categories
- **Price Input** with decimal support
- **Real-time Preview** of uploaded images
- **Success/Error Notifications** with toast messages
- **Cloudinary Integration** for image storage

### 📋 **Food List Management**
- **Complete Catalog View** with images and details
- **Search Functionality** by name or category
- **Category Badges** with color coding
- **Statistics Cards** showing total items, categories, average price
- **Delete Operations** with confirmation
- **Skeleton Loading** for better UX
- **Responsive Grid Layout** adapts to screen size

### 🚚 **Order Management**
- **Real-time Order List** with pagination
- **Order Statistics** - Total, Processing, Out for Delivery, Delivered
- **Status Filters** - Filter by order status
- **Search Orders** by ID or customer name
- **Visual Status Indicators** with icons and colors
- **Order Details** - Items, customer info, delivery address
- **Status Updates** with dropdown selector
- **Refresh Button** for manual updates
- **Pagination Controls** for large order lists

### 🎨 **UI/UX Features**
- **Modern Gradient Design** with vibrant colors
- **Smooth Animations** and transitions
- **Skeleton Loading States** for all data fetching
- **Toast Notifications** for user feedback
- **Side navigation** that moves to the top on phones
- **Color-coded Categories** for quick identification
- **Icon-based Status** indicators
- **Hover Effects** on interactive elements

## 🛠️ Technologies & Dependencies

### Core Technologies
- **React 19.1.1** - Latest React with modern features
- **Vite 7.1.7** - Lightning-fast build tool
- **React Router DOM 7.9.4** - Client-side routing
- **Tailwind CSS 4.1.14** - Utility-first CSS framework

### API & State Management
- **Axios 1.12.2** - HTTP client for API calls
- **React Toastify 11.0.5** - Toast notifications
- **Props Drilling** - Simple state management for admin context

### Development Tools
- **ESLint 9.36.0** - Code quality and linting
- **PostCSS 8.5.6** - CSS processing
- **@vitejs/plugin-react 5.0.4** - React Fast Refresh

## 📁 Project Structure

```
admin/
├── public/                 # Static assets
│   └── vite.svg           # Vite logo
├── src/
│   ├── assets/            # Images and icons
│   │   ├── add_icon.png   # Add button icon
│   │   ├── logo.png       # Food Flow logo
│   │   ├── order_icon.png # Order menu icon
│   │   ├── parcel_icon.png # Delivery icon
│   │   ├── profile_image.png # Admin avatar
│   │   ├── upload_area.png # Upload placeholder
│   │   ├── assets.js      # Asset exports
│   │   └── frontend_assets/ # Shared assets (60 files)
│   ├── components/        # Reusable components
│   │   ├── Sidebar.jsx    # Main navigation
│   │   ├── OrdersTable.jsx # Order rows, used on Home and Orders
│   │   ├── SalesChart.jsx # Sales today and over 7 days, on Home
│   │   ├── DishPhoto.jsx  # Dish photo with a fallback
│   │   └── Icon.jsx       # Line icons
│   ├── pages/             # Page components
│   │   ├── Home.jsx       # Overview: waiting orders, sales, best seller
│   │   ├── Add-Items.jsx  # Add new food item form
│   │   ├── List-Items.jsx # Food catalog management
│   │   └── Orders.jsx     # Order management dashboard
│   ├── UX/                # Design mockups
│   │   ├── adminOrderPage.png
│   │   ├── controllers.png
│   │   ├── inputChoices.png
│   │   ├── list Items.png
│   │   ├── navHeader-navSide.png
│   │   └── oreders.png
│   ├── App.jsx            # Main app component with routing
│   ├── main.jsx           # App entry point
│   └── index.css          # Global styles and animations
├── .gitignore             # Git ignore rules
├── eslint.config.js       # ESLint configuration
├── index.html             # HTML entry point
├── package.json           # Dependencies and scripts
├── postcss.config.mjs     # PostCSS configuration
├── vite.config.js         # Vite configuration
└── README.md              # This file
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Backend server running on port 4000
- Admin credentials for authentication

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd admin
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   The admin panel connects to the backend API. Ensure your backend is running on `http://localhost:4000`

4. **Start development server**
   ```bash
   npm run dev
   ```
   The admin panel will open at `http://localhost:5173`

5. **Build for production**
   ```bash
   npm run build
   ```

6. **Preview production build**
   ```bash
   npm run preview
   ```

## 🔧 Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build optimized production bundle
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint for code quality

## 📡 API Integration

The admin panel communicates with the backend through these endpoints:

### **Food Management**
- `GET /api/food/get` - Fetch all food items
- `POST /api/food/add` - Add new food item (with image upload)
- `DELETE /api/food/remove` - Remove food item by ID

### **Order Management**
- `GET /api/order/orders?page=1&limit=10` - Fetch paginated orders
- `PUT /api/order/update-status` - Update order status

## 🎨 Design System

### **Color Palette**
- **Primary**: `#ff6b6b` (Tomato Red) - Main brand color
- **Gradients**: 
  - Red: `from-[#ff6b6b] to-[#ee5a6f]`
  - Purple: `from-violet-500 to-purple-600`
  - Green: `from-green-400 to-emerald-600`
  - Blue: `from-blue-400 to-indigo-600`
  - Amber: `from-amber-400 to-orange-500`

### **Category Colors**
- **Salad**: Green (`bg-green-100 text-green-700`)
- **Rolls**: Yellow (`bg-yellow-100 text-yellow-700`)
- **Deserts**: Pink (`bg-pink-100 text-pink-700`)
- **Sandwich**: Orange (`bg-orange-100 text-orange-700`)
- **Cake**: Purple (`bg-purple-100 text-purple-700`)
- **Pure-Veg**: Emerald (`bg-emerald-100 text-emerald-700`)
- **Pasta**: Blue (`bg-blue-100 text-blue-700`)
- **Noodles**: Red (`bg-red-100 text-red-700`)
- **Burger**: Amber (`bg-amber-100 text-amber-700`)

### **Order Status Colors**
- **Food Processing**: Amber with ⏳ icon
- **Out for Delivery**: Blue with 🚴 icon
- **Delivered**: Green with ✅ icon
- **Cancelled**: Red with ❌ icon

### **Typography**
- **Font Family**: System fonts with fallbacks
- **Headings**: Bold (700-900 weight)
- **Body**: Regular (400-600 weight)
- **Sizes**: Responsive scaling from mobile to desktop

### **Animations**
- **fadeInUp**: Smooth entrance animation
- **Skeleton Loading**: Pulse animation for loading states
- **Hover Effects**: Scale and color transitions
- **Button States**: Active, hover, disabled states

## 🔒 Security Features

### **Authentication**
- Admin-only access (implement authentication in production)
- Token-based authorization for API calls
- Protected routes for sensitive operations

### **Data Validation**
- Form validation before submission
- Image type and size validation
- Required field checks
- Price format validation

### **Error Handling**
- Try-catch blocks for all API calls
- User-friendly error messages
- Toast notifications for feedback
- Graceful degradation on failures

## 📊 Features Breakdown

### **Add Items Page**
1. **Image Upload Section**
   - Click to upload or drag-and-drop
   - Image preview with remove option
   - File type validation (PNG, JPG)
   - Size limit enforcement

2. **Product Details Form**
   - Product name input
   - Description textarea
   - Category dropdown (9 categories)
   - Price input with decimal support
   - Form validation
   - Submit button with loading state

### **List Items Page**
1. **Header Section**
   - Page title and item count
   - Search bar with icon
   - Refresh functionality

2. **Statistics Cards**
   - Total items count
   - Number of categories
   - Average price calculation
   - Filtered results count

3. **Food Items Table**
   - Image thumbnail
   - Name and description
   - Category badge
   - Price display
   - Delete button with confirmation
   - Skeleton loading states

### **Orders Page**
1. **Header Section**
   - Page title and description
   - Refresh button

2. **Statistics Dashboard**
   - Total orders count
   - Processing orders
   - Out for delivery count
   - Delivered orders

3. **Filter System**
   - All orders view
   - Filter by status
   - Search by ID or customer name

4. **Order Cards**
   - Order ID and date
   - Customer information
   - Delivery address
   - Order items with images
   - Total amount
   - Payment status
   - Status indicator
   - Status update dropdown

5. **Pagination**
   - Previous/Next buttons
   - Page number buttons
   - Disabled states for boundaries

## 🚀 Performance Optimizations

- **Code Splitting** with React Router
- **Lazy Loading** for images
- **Optimized Bundle** with Vite
- **Skeleton Loading** for perceived performance
- **Debounced Search** to reduce API calls
- **Optimistic Updates** for better UX
- **Image Optimization** through Cloudinary
- **Minimal Re-renders** with proper state management

## 🎯 Key Features Summary

✅ **Complete Food Management** - Add, view, search, delete menu items  
✅ **Real-time Order Processing** - Track and update order status  
✅ **Beautiful Analytics** - Visual statistics and insights  
✅ **Image Upload** - Drag-and-drop with preview  
✅ **Advanced Filtering** - Search and filter by multiple criteria  
✅ **Responsive Design** - Works on desktop, tablet, and mobile  
✅ **Skeleton Loading** - Better perceived performance  
✅ **Toast Notifications** - Real-time feedback  
✅ **Pagination** - Handle large datasets efficiently  
✅ **Modern UI** - Gradient designs and smooth animations

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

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
- **Vite Team** for the blazing-fast build tool
- **Tailwind CSS** for the utility-first CSS framework
- **Cloudinary** for image management services

---

**Made with ❤️ by Ahmed Mohamed**

