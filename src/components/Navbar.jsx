'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useCart } from '@/contexts/CartContext';
import { useAuth } from '@/contexts/AuthContext';
import { 
  FiShoppingCart, 
  FiSearch, 
  FiUser, 
  FiMenu, 
  FiX
} from 'react-icons/fi';

export default function Navbar() {
  const { itemCount } = useCart() || { itemCount: 0 };
  const { user } = useAuth() || {};
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-surface/80 backdrop-blur-md transition-all duration-200 shadow-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          
          {/* Left: Logo & Brand */}
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="relative h-10 w-10 flex-shrink-0 overflow-hidden rounded-full ring-2 ring-primary-light group-hover:ring-primary transition-all shadow-sm">
                <img 
                  src="https://i.ibb.co.com/23yKyzRz/300057861-202762702105016-4925052390946235079-n.jpg" 
                  alt="Heritage River Logo" 
                  className="h-full w-full object-cover"
                />
              </div>
              <span className="text-xl font-bold tracking-tight text-foreground">
                 <span className="text-primary">হাওর</span>হেরিটেজ
              </span>
            </Link>
          </div>

          {/* Center: Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link 
              href="/" 
              className="text-sm font-medium text-foreground hover:text-primary transition-colors"
            >
              Home
            </Link>
            <Link 
              href="/store" 
              className="text-sm font-medium text-foreground hover:text-primary transition-colors"
            >
              Store
            </Link>
            <Link 
              href="/about" 
              className="text-sm font-medium text-foreground hover:text-primary transition-colors"
            >
              About Us
            </Link>
          </nav>

          {/* Right: Actions */}
          <div className="flex items-center gap-4">
            
            {/* Search Bar (Desktop) */}
            <div className="hidden lg:flex relative group">
              <input 
                type="text" 
                placeholder="Search products..." 
                className="w-48 bg-background border border-border rounded-full py-1.5 pl-4 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all group-hover:w-64"
              />
              <FiSearch className="absolute right-3 top-1/2 -translate-y-1/2 text-muted h-4 w-4" />
            </div>

            {/* Cart Button */}
            <Link href="/cart" className="relative p-2 text-muted hover:text-primary transition-colors group">
              <span className="sr-only">View cart</span>
              <FiShoppingCart className="h-6 w-6 group-hover:scale-110 transition-transform" />
              {itemCount > 0 && (
                <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-white animate-bounce shadow-md">
                  {itemCount}
                </span>
              )}
            </Link>

            {/* Profile / Login */}
            <Link 
              href={user ? "/profile" : "/login"} 
              className="hidden sm:flex p-2 text-muted hover:text-primary transition-colors rounded-full hover:bg-primary-light/50"
            >
              <FiUser className="h-6 w-6" />
            </Link>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-foreground hover:text-primary"
            >
              {isMobileMenuOpen ? (
                <FiX className="h-6 w-6" />
              ) : (
                <FiMenu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu (Dropdown) */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-border bg-surface shadow-xl">
          <div className="px-4 pt-2 pb-6 space-y-1">
            <Link 
              href="/" 
              className="block px-3 py-3 text-base font-medium text-foreground hover:text-primary hover:bg-primary-light/10 rounded-md"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Home
            </Link>
            <Link 
              href="/store" 
              className="block px-3 py-3 text-base font-medium text-foreground hover:text-primary hover:bg-primary-light/10 rounded-md"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Store
            </Link>
            <Link 
              href="/about" 
              className="block px-3 py-3 text-base font-medium text-foreground hover:text-primary hover:bg-primary-light/10 rounded-md"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              About Us
            </Link>
            <div className="pt-4 border-t border-border mt-4">
              <Link 
                href={user ? "/profile" : "/login"} 
                className="block px-3 py-3 text-base font-medium text-primary bg-primary-light/10 rounded-md text-center"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {user ? 'My Profile' : 'Sign In / Register'}
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}