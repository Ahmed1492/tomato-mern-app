import { useContext, useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { StoreContext } from "../context/StoreContext";
import SearchBar from "./SearchBar";
import AccountMenu from "./AccountMenu";
import Icon from "./Icon";
import { toast } from "react-toastify";

const Navbar = ({ setIsLogin }) => {
  const [menu, setMenu] = useState("home");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const { cartItems, token, setToken, setCartItems, userData } = useContext(StoreContext);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Set active menu based on pathname
  useEffect(() => {
    if (location.pathname === '/') setMenu('home');
    else if (location.pathname === '/search') setMenu('search');
    else if (location.pathname === '/about') setMenu('about');
    else if (location.pathname === '/contact') setMenu('contact');
    else if (location.pathname === '/cart') setMenu('cart');
    else if (location.pathname === '/my-orders') setMenu('orders');
    else if (location.pathname === '/profile') setMenu('profile');
    else setMenu('');
  }, [location.pathname]);

  const logout = () => {
    setToken("");
    localStorage.removeItem("food_flow_token");
    setCartItems({});
    navigate("/");
    toast.success("Logged out successfully");
  };

  const cartCount = cartItems ? Object.values(cartItems).filter(v => v > 0).length : 0;

  const navItems = [
    { name: "home", href: "/", label: "Home" },
    { name: "search", href: "/search", label: "Search" },
    { name: "about", href: "/about", label: "About" },
    { name: "orders", href: "/my-orders", label: "My Orders" },
    { name: "contact", href: "/contact", label: "Contact" },
  ];

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-100 ${
        isScrolled 
          ? 'bg-white/95 backdrop-blur-lg shadow-lg py-3' 
          : 'bg-white/90 backdrop-blur-sm py-5'
      }`}>
        <div className="flex items-center text-[#49557e] justify-between page-x">
          {/* Logo */}
          <div 
            onClick={() => navigate("/")}
            className="cursor-pointer transform hover:scale-105 transition-transform duration-100"
          >
            <img
              className="w-[100px] sm:w-[150px]"
              src="/logo.png"
              alt="Tomato"
            />
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center text-base gap-7 xl:gap-9">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                onClick={() => setMenu(item.name)}
                className={`capitalize relative py-2 transition-all duration-100 group font-medium
                  ${menu === item.name
                    ? "text-brand after:w-full"
                    : "text-gray-700 hover:text-brand after:w-0 hover:after:w-full"
                  }
                  after:absolute after:left-0 after:bottom-0 after:h-[2px] 
                  after:bg-brand
                  after:transition-all after:duration-100`}
              >
                <span className="relative z-10 hover:scale-105 transition-transform duration-100">{item.label}</span>
              </Link>
            ))}
          </div>

          {/* Right Side Actions */}
          <div className="flex gap-2.5 items-center shrink-0">
            {/* Mobile Menu Button */}
            <button
              type="button"
              aria-label="Menu"
              aria-expanded={isMobileMenuOpen}
              className="lg:hidden w-11 h-11 flex items-center justify-center bg-gray-50 hover:bg-gray-100 text-gray-800 rounded-full transition-colors duration-100"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <Icon name="menu" />
            </button>

            {/* Search Icon */}
            <button
              type="button"
              aria-label="Search"
              onClick={() => setIsSearchOpen(true)}
              className="hidden lg:flex w-11 h-11 items-center justify-center bg-gray-50 hover:bg-gray-100 text-gray-800 rounded-full cursor-pointer transition-colors duration-100"
            >
              <Icon name="search" />
            </button>

            {/* Cart */}
            <Link
              to="/cart"
              aria-label={`Basket, ${cartCount} ${cartCount === 1 ? "item" : "items"}`}
              className="relative w-11 h-11 flex items-center justify-center bg-gray-50 hover:bg-gray-100 text-gray-800 rounded-full transition-colors duration-100"
            >
              <Icon name="bag" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-brand text-white text-xs font-bold rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* User Menu */}
            {token ? (
              <AccountMenu user={userData} cartCount={cartCount} onLogout={logout} />
            ) : (
              <button
                onClick={() => {
                  if (setIsLogin) {
                    setIsLogin(true);
                  }
                }}
                className="btn-primary text-white font-semibold px-6 py-2 rounded-full text-sm md:text-base hover:scale-105 transition-all duration-100"
              >
                Sign In
              </button>
            )}
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="fixed top-20 left-4 right-4 bg-white rounded-2xl shadow-2xl z-50 lg:hidden fadeIn">
          <div className="p-6">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                onClick={() => {
                  setMenu(item.name);
                  setIsMobileMenuOpen(false);
                }}
                className={`block py-3 px-4 rounded-xl mb-2 transition-all duration-100 ${
                  menu === item.name
                    ? "bg-brand-btn text-white"
                    : "text-gray-700 hover:bg-gray-100"
                }`}
              >
                {item.label}
              </Link>
            ))}
            
            {/* Mobile Search Button */}
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                setIsSearchOpen(true);
              }}
              className="w-full mb-2 py-3 px-4 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium rounded-xl transition-all duration-100 flex items-center gap-3"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              Search Menu
            </button>
            
            {/* Mobile Sign In Button */}
            {!token && (
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  if (setIsLogin) {
                    setIsLogin(true);
                  }
                }}
                className="w-full mt-4 py-3 px-4 bg-brand-btn text-white font-semibold rounded-xl transition-all duration-100"
              >
                Sign In
              </button>
            )}
          </div>
        </div>
      )}

      {/* Search Bar Modal */}
      {isSearchOpen && <SearchBar onClose={() => setIsSearchOpen(false)} />}
    </>
  );
};

export default Navbar;
