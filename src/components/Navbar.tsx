import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Heart, Menu, X, Search, ShoppingBag, User, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();
  const { isAuthenticated, user, logout } = useAuth();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery)}`);
      setSearchQuery('');
    }
  };

  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center">
            <Link to="/" className="text-2xl font-serif font-bold text-charcoal-900">
              VELORA
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-charcoal-600 hover:text-charcoal-900 transition-colors">
              Home
            </Link>
            <Link to="/shop" className="text-charcoal-600 hover:text-charcoal-900 transition-colors">
              Shop
            </Link>
            <Link to="/shop?skinType=Normal" className="text-charcoal-600 hover:text-charcoal-900 transition-colors">
              Skin Concerns
            </Link>
            <Link to="/shop?sort=rating" className="text-charcoal-600 hover:text-charcoal-900 transition-colors">
              Best Sellers
            </Link>
            <Link to="/about" className="text-charcoal-600 hover:text-charcoal-900 transition-colors">
              About
            </Link>
            <Link to="/contact" className="text-charcoal-600 hover:text-charcoal-900 transition-colors">
              Contact
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-4">
            <form onSubmit={handleSearch} className="relative">
              <input
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-48 pl-10 pr-4 py-2 border border-gray-200 rounded-full focus:outline-none focus:border-gold-500 text-sm"
              />
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            </form>

            <Link to="/wishlist" className="text-charcoal-600 hover:text-charcoal-900 transition-colors">
              <Heart className="w-5 h-5" />
            </Link>

            <Link to="/cart" className="text-charcoal-600 hover:text-charcoal-900 transition-colors">
              <ShoppingBag className="w-5 h-5" />
            </Link>

            {isAuthenticated ? (
              <div className="relative group">
                <button className="flex items-center space-x-2 text-charcoal-600 hover:text-charcoal-900">
                  <User className="w-5 h-5" />
                  <span className="text-sm">{user?.name}</span>
                </button>
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-2 hidden group-hover:block">
                  {user?.role === 'admin' && (
                    <Link
                      to="/admin"
                      className="block px-4 py-2 text-sm text-charcoal-600 hover:bg-gray-50"
                    >
                      Admin Dashboard
                    </Link>
                  )}
                  <Link
                    to="/account"
                    className="block px-4 py-2 text-sm text-charcoal-600 hover:bg-gray-50"
                  >
                    My Account
                  </Link>
                  <Link
                    to="/orders"
                    className="block px-4 py-2 text-sm text-charcoal-600 hover:bg-gray-50"
                  >
                    My Orders
                  </Link>
                  <button
                    onClick={logout}
                    className="w-full text-left px-4 py-2 text-sm text-charcoal-600 hover:bg-gray-50 flex items-center"
                  >
                    <LogOut className="w-4 h-4 mr-2" />
                    Logout
                  </button>
                </div>
              </div>
            ) : (
              <Link
                to="/login"
                className="text-charcoal-600 hover:text-charcoal-900 transition-colors"
              >
                <User className="w-5 h-5" />
              </Link>
            )}
          </div>

          <button
            className="md:hidden"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100">
          <div className="px-4 py-4 space-y-3">
            <form onSubmit={handleSearch} className="relative">
              <input
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-full focus:outline-none focus:border-gold-500 text-sm"
              />
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            </form>
            <Link to="/" className="block text-charcoal-600 hover:text-charcoal-900 py-2">
              Home
            </Link>
            <Link to="/shop" className="block text-charcoal-600 hover:text-charcoal-900 py-2">
              Shop
            </Link>
            <Link to="/shop?skinType=Normal" className="block text-charcoal-600 hover:text-charcoal-900 py-2">
              Skin Concerns
            </Link>
            <Link to="/shop?sort=rating" className="block text-charcoal-600 hover:text-charcoal-900 py-2">
              Best Sellers
            </Link>
            <Link to="/about" className="block text-charcoal-600 hover:text-charcoal-900 py-2">
              About
            </Link>
            <Link to="/contact" className="block text-charcoal-600 hover:text-charcoal-900 py-2">
              Contact
            </Link>
            <div className="flex items-center space-x-4 py-2 border-t border-gray-100 pt-4">
              <Link to="/wishlist" className="text-charcoal-600">
                <Heart className="w-5 h-5" />
              </Link>
              <Link to="/cart" className="text-charcoal-600">
                <ShoppingBag className="w-5 h-5" />
              </Link>
              {isAuthenticated ? (
                <>
                  <Link to="/account" className="text-charcoal-600">
                    <User className="w-5 h-5" />
                  </Link>
                  <button onClick={logout} className="text-charcoal-600">
                    <LogOut className="w-5 h-5" />
                  </button>
                </>
              ) : (
                <Link to="/login" className="text-charcoal-600">
                  <User className="w-5 h-5" />
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
