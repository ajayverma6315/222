import { useEffect } from "react";
import { Link } from "react-router-dom";

interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SearchOverlay({ isOpen, onClose }: SearchOverlayProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.classList.add("search-open");
    } else {
      document.body.classList.remove("search-open");
    }
    return () => document.body.classList.remove("search-open");
  }, [isOpen]);

  return (
    <div
      className={`fixed inset-0 z-[100] bg-surface/95 backdrop-blur-xl flex flex-col transition-all duration-700 ease-out overflow-y-auto ${
        isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
      }`}
    >
      {/* Search Header Area */}
      <div className="w-full max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop pt-12 pb-8 border-b border-outline-variant/30 relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-12 right-margin-mobile md:right-margin-desktop text-on-surface-variant hover:text-primary transition-colors p-2 rounded-full hover:bg-surface-container-highest cursor-pointer"
        >
          <span className="material-symbols-outlined text-[32px]">close</span>
        </button>
        {/* Search Input */}
        <div className="max-w-3xl relative mt-8 md:mt-0">
          <span className="material-symbols-outlined absolute left-0 top-1/2 -translate-y-1/2 text-[40px] text-primary">search</span>
          <input
            autoFocus={isOpen}
            className="w-full bg-transparent border-none outline-none font-display-xl-mobile md:font-display-xl text-display-xl-mobile md:text-display-xl text-primary placeholder-on-surface-variant/40 pl-16 py-4 focus:ring-0 focus:border-none"
            placeholder="Search LUMEN..."
            type="text"
            defaultValue=""
          />
        </div>
      </div>
      
      {/* Search Content Area */}
      <div className="w-full max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-12 grid grid-cols-1 md:grid-cols-12 gap-section-gap">
        {/* Left Column: Suggestions & Trends (4 cols) */}
        <div className="col-span-1 md:col-span-4 flex flex-col gap-12">
          {/* Predictive Suggestions */}
          <div>
            <h3 className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-widest mb-6">Suggestions</h3>
            <ul className="flex flex-col gap-4">
              <li>
                <Link onClick={onClose} className="font-body-lg text-body-lg text-primary hover:text-secondary transition-colors flex items-center gap-3 group" to="/product/weekender-duffel">
                  <span className="material-symbols-outlined text-outline-variant group-hover:text-secondary transition-colors text-[20px]">search</span>
                  Leather <strong className="font-bold">Duffel</strong>
                </Link>
              </li>
              <li>
                <Link onClick={onClose} className="font-body-lg text-body-lg text-primary hover:text-secondary transition-colors flex items-center gap-3 group" to="/product/slim-card-holder">
                  <span className="material-symbols-outlined text-outline-variant group-hover:text-secondary transition-colors text-[20px]">search</span>
                  Leather <strong className="font-bold">Wallet</strong>
                </Link>
              </li>
              <li>
                <Link onClick={onClose} className="font-body-lg text-body-lg text-primary hover:text-secondary transition-colors flex items-center gap-3 group" to="/product/care-kit">
                  <span className="material-symbols-outlined text-outline-variant group-hover:text-secondary transition-colors text-[20px]">search</span>
                  Leather <strong className="font-bold">Care Kit</strong>
                </Link>
              </li>
              <li>
                <Link onClick={onClose} className="font-body-lg text-body-lg text-primary hover:text-secondary transition-colors flex items-center gap-3 group" to="/travel">
                  <span className="material-symbols-outlined text-outline-variant group-hover:text-secondary transition-colors text-[20px]">search</span>
                  Vegan Leather Alternatives
                </Link>
              </li>
            </ul>
          </div>
          {/* Trending Categories */}
          <div>
            <h3 className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-widest mb-6">Trending Now</h3>
            <div className="flex flex-wrap gap-3">
              <Link onClick={onClose} className="px-5 py-2 rounded-full bg-surface-container-highest font-body-md text-body-md text-primary hover:bg-primary hover:text-on-primary transition-all duration-300" to="/travel">Travel</Link>
              <Link onClick={onClose} className="px-5 py-2 rounded-full bg-surface-container-highest font-body-md text-body-md text-primary hover:bg-primary hover:text-on-primary transition-all duration-300" to="/grooming">Grooming</Link>
              <Link onClick={onClose} className="px-5 py-2 rounded-full bg-surface-container-highest font-body-md text-body-md text-primary hover:bg-primary hover:text-on-primary transition-all duration-300" to="/travel">Weekend Essentials</Link>
              <Link onClick={onClose} className="px-5 py-2 rounded-full bg-surface-container-highest font-body-md text-body-md text-primary hover:bg-primary hover:text-on-primary transition-all duration-300" to="/accessories">New Arrivals</Link>
            </div>
          </div>
        </div>
        {/* Right Column: Featured Results (8 cols) */}
        <div className="col-span-1 md:col-span-8">
          <div className="flex justify-between items-end mb-8 border-b border-outline-variant/30 pb-4">
            <h3 className="font-headline-md text-headline-md text-primary">Featured Essentials</h3>
            <Link onClick={onClose} className="font-label-sm text-label-sm text-secondary hover:underline underline-offset-4 transition-all" to="/travel">View All Results (24)</Link>
          </div>
          {/* Product Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter">
            {/* Product Card 1 */}
            <Link onClick={onClose} className="group block bg-surface-container-lowest rounded-xl p-4 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(17,24,39,0.05)] border border-transparent hover:border-outline-variant/20" to="/product/weekender-duffel">
              <div className="aspect-[4/5] bg-surface-container-low rounded-lg mb-6 overflow-hidden relative">
                <img
                  alt="Brown leather duffel bag"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCCDk2XJGuiTASSd4WXanDJTECoZRISSJBxeE_J5rGd3IIhw1zMFZaHPkAtx-Z6VkRqzaHdp1AZ63i80lVjgKy7dyA5QKuNL6PBrF1jzuLu3EvsBl4C-CqovotcXMP1Z9Qo2UhxQRrEJuIdCZ0R54d31h4jwMllU_rhbs1MMU4gJrTvXFv-KTDwUgHF5IRx5oAIJcOPu_UmnM3IiLEPNaN5Oj7KxQdYV0bsGI9QgeH1xPVRHJglqJba1-6ttL7t48n1CUt2-SspsrQ"
                />
                <div className="absolute top-3 left-3 bg-tertiary-fixed-dim px-3 py-1 rounded-full font-label-sm text-label-sm text-on-tertiary-fixed-variant">Best Seller</div>
              </div>
              <div className="flex flex-col gap-1">
                <h4 className="font-body-lg text-body-lg text-primary font-semibold group-hover:text-secondary transition-colors">The Weekender Duffel</h4>
                <p className="font-body-md text-body-md text-on-surface-variant">Full-Grain Leather</p>
                <p className="font-body-lg text-body-lg text-primary mt-2">$450</p>
              </div>
            </Link>
            {/* Product Card 2 */}
            <Link onClick={onClose} className="group block bg-surface-container-lowest rounded-xl p-4 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(17,24,39,0.05)] border border-transparent hover:border-outline-variant/20" to="/product/slim-card-holder">
              <div className="aspect-[4/5] bg-surface-container-low rounded-lg mb-6 overflow-hidden relative">
                <img
                  alt="Minimalist leather wallet"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuD5VzVBxsN6MpBuO93aGgjYAmBe5JMmcA78vuZnoGyHb0aL2lOW5h7m7PWSgmwu_tr9BqTrYo6_DhSjDkA7aZIhyusnM8Tiyz6WAnsWPPY1ZSeQ-GupDdejEVp0u7f_gWgGDoBpeiqGOSzmSuKOY3vwQnL7ydItc96DIXHomWMA4Be3SGMiKYj6yi-qtBYSSdmOaQ9J5KTt9t9KILWlY1aOwVYShqbukoJOoPQhwbtHvHpT57ii4QCExIn_1V7pGvhDW91E5c6j390"
                />
              </div>
              <div className="flex flex-col gap-1">
                <h4 className="font-body-lg text-body-lg text-primary font-semibold group-hover:text-secondary transition-colors">Slim Cardholder</h4>
                <p className="font-body-md text-body-md text-on-surface-variant">Matte Black Leather</p>
                <p className="font-body-lg text-body-lg text-primary mt-2">$85</p>
              </div>
            </Link>
            {/* Product Card 3 */}
            <Link onClick={onClose} className="hidden lg:block group bg-surface-container-lowest rounded-xl p-4 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(17,24,39,0.05)] border border-transparent hover:border-outline-variant/20" to="/product/essential-wash-bag">
              <div className="aspect-[4/5] bg-surface-container-low rounded-lg mb-6 overflow-hidden relative">
                <img
                  alt="Leather wash bag"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCVZQhilfAlvm8obDdb7i4OfibXLtxunmkvZqCfMOXanyruef-HanWKw1FPoP2NURx-TlFt41_J89qyH8tAM8DnCSfflC-baIZZf5OSUeCubfpYRspBC0MQDQ-J1cZqaMp1vvPOhrHFPNbEB08JKMB7RRSBShccQBPYUp_cfedpAkt3-PFrTy3lW6TQVX2gfwfyPtphJH41M9vOdt5q-RnKZc7RgH5bqNH-qXd4On2ozNbha0WKRUXs9rLTfW2iaMSVh18TXTZy6oQ"
                />
              </div>
              <div className="flex flex-col gap-1">
                <h4 className="font-body-lg text-body-lg text-primary font-semibold group-hover:text-secondary transition-colors">Essential Wash Bag</h4>
                <p className="font-body-md text-body-md text-on-surface-variant">Tan Leather</p>
                <p className="font-body-lg text-body-lg text-primary mt-2">$120</p>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
