import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { SearchOverlay } from "./SearchOverlay";
import { CartSlideOver } from "./CartSlideOver";
import { useCart } from "../contexts/CartContext";

export function TopNavBar({ variant = "default" }: { variant?: "default" | "transparent" }) {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { isCartOpen, openCart, closeCart, cartCount } = useCart();
  const location = useLocation();

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  const isTransparent = variant === "transparent";

  const getLinkClasses = (path: string) => {
    const isActive = location.pathname.startsWith(path) && path !== '/';
    const baseClasses = "font-label-sm text-[10px] tracking-[0.3em] uppercase smooth-transition pb-1 border-b";
    if (isTransparent) {
      return `${baseClasses} ${
        isActive ? 'text-white border-white' : 'text-white/60 border-transparent hover:text-white hover:border-white/40'
      }`;
    }
    return `${baseClasses} ${
      isActive ? 'text-primary border-primary' : 'text-on-surface-variant border-transparent hover:text-primary hover:border-primary/20'
    }`;
  };

  const navClasses = isTransparent
    ? "bg-transparent absolute top-0 w-full z-50 smooth-transition"
    : "sticky top-0 w-full z-50 bg-white/80 backdrop-blur-xl border-b border-primary/5 smooth-transition";

  const textColorClasses = isTransparent ? "text-white" : "text-primary";
  const logoClasses = isTransparent 
    ? "font-display text-[1.5rem] tracking-[-0.05em] text-white hover:opacity-70 transition-opacity duration-500 font-medium"
    : "font-display text-[1.5rem] tracking-[-0.05em] text-primary hover:opacity-70 transition-opacity duration-500";
  const menuIconClasses = isTransparent ? "text-white" : "text-primary";

  return (
    <nav className={navClasses}>
      <div className="flex justify-between items-center w-full px-margin-mobile md:px-margin-desktop py-8 max-w-container-max mx-auto relative z-50">
        <div className="flex-1 flex items-center md:gap-14">
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle mobile menu"
            className={`md:hidden hover:opacity-70 transition-opacity duration-500 mr-4 ${menuIconClasses}`}
          >
            <span className="material-symbols-outlined text-[24px]">
              {isMobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
          
          <Link
            className={logoClasses}
            to="/"
          >
            LUMEN
          </Link>
          
          <div className="hidden md:flex items-center gap-10">
            <Link
              className={getLinkClasses('/travel')}
              to="/travel"
            >
              Travel
            </Link>
            <Link
              className={getLinkClasses('/accessories')}
              to="/accessories"
            >
              Accessories
            </Link>
            <Link
              className={getLinkClasses('/grooming')}
              to="/grooming"
            >
              Grooming
            </Link>
             <Link
              className={getLinkClasses('/product')}
              to="/product/paradigm-backpack"
            >
              Utility
            </Link>
          </div>
        </div>
        
        <div className={`flex items-center gap-8 font-body text-label-sm ${textColorClasses}`}>
          <button 
            onClick={() => setIsSearchOpen(true)}
            aria-label="Search" 
            className="hover:opacity-70 transition-opacity duration-500 flex items-center cursor-pointer"
          >
            <span className="material-symbols-outlined text-[22px]">search</span>
          </button>
          <Link aria-label="Account" to="/account" className="hover:opacity-70 transition-opacity duration-500 items-center hidden sm:flex cursor-pointer">
            <span className="material-symbols-outlined text-[22px]" data-icon="person">person</span>
          </Link>
          <button 
            onClick={openCart}
            aria-label="Cart" 
            className="hover:opacity-70 transition-opacity duration-500 flex items-center relative cursor-pointer"
          >
            <span className="material-symbols-outlined text-[22px]" data-icon="shopping_bag">shopping_bag</span>
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1.5 w-3.5 h-3.5 bg-primary text-white rounded-full text-[8px] flex items-center justify-center font-bold">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div 
        className={`fixed inset-0 bg-surface z-40 transform transition-transform duration-500 ease-in-out pt-24 px-margin-mobile flex flex-col md:hidden ${
          isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex flex-col gap-8 text-headline-md tracking-tight">
          <Link to="/travel" className="text-primary hover:text-secondary hover:translate-x-2 transition-all">Travel</Link>
          <Link to="/accessories" className="text-primary hover:text-secondary hover:translate-x-2 transition-all">Accessories</Link>
          <Link to="/grooming" className="text-primary hover:text-secondary hover:translate-x-2 transition-all">Grooming</Link>
          <Link to="/product/paradigm-backpack" className="text-primary hover:text-secondary hover:translate-x-2 transition-all">Utility</Link>
        </div>
        <div className="mt-auto pb-12 flex flex-col gap-6">
          <div className="h-px w-full bg-outline-variant/30"></div>
          <Link to="/account" className="flex items-center gap-3 text-on-surface-variant font-body-md hover:text-primary transition-colors">
            <span className="material-symbols-outlined">person</span>
            My Account
          </Link>
        </div>
      </div>

      <SearchOverlay isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
      <CartSlideOver isOpen={isCartOpen} onClose={closeCart} />
    </nav>
  );
}
