import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { useCart } from "../contexts/CartContext";

export function CartSlideOver({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [render, setRender] = useState(isOpen);
  const [visible, setVisible] = useState(false);
  const { items, updateQuantity, removeItem, cartTotal, cartCount } = useCart();

  useEffect(() => {
    if (isOpen) {
      setRender(true);
      requestAnimationFrame(() => requestAnimationFrame(() => setVisible(true)));
      document.body.style.overflow = 'hidden';
    } else {
      setVisible(false);
      document.body.style.overflow = '';
      const timer = setTimeout(() => setRender(false), 500);
      return () => clearTimeout(timer);
    }
    return () => { document.body.style.overflow = ''; }
  }, [isOpen]);

  if (!render) return null;

  return (
    <>
      <div 
        className={`fixed inset-0 bg-primary/20 backdrop-blur-sm z-[100] transition-opacity duration-500 ${visible ? 'opacity-100' : 'opacity-0'}`} 
        onClick={onClose}
        aria-hidden="true"
      />
      
      <div className={`fixed inset-y-0 right-0 z-[110] w-full md:max-w-md flex flex-col bg-surface shadow-2xl transform transition-transform duration-700 ease-[cubic-bezier(0.23,1,0.32,1)]  ${visible ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex items-center justify-between px-10 py-10">
          <h2 className="font-display text-3xl text-primary flex items-baseline gap-3">
            Your Cart 
            <span className="font-body text-sm font-light text-on-surface-variant">({cartCount})</span>
          </h2>
          <button 
            onClick={onClose}
            className="text-on-surface-variant hover:text-primary smooth-transition flex items-center justify-center cursor-pointer"
          >
            <span className="material-symbols-outlined font-extralight text-[28px]">close</span>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-10 space-y-10 custom-scrollbar pb-10">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-on-surface-variant p-8">
              <div className="w-20 h-20 rounded-full bg-surface-container flex items-center justify-center mb-10">
                <span className="material-symbols-outlined text-4xl text-primary font-extralight">shopping_bag</span>
              </div>
              <p className="font-display text-xl text-primary mb-10">Your bag is empty.</p>
              <button 
                onClick={onClose} 
                className="group relative px-10 py-4 bg-primary text-white rounded-full font-label-sm tracking-[0.2em] smooth-transition overflow-hidden"
              >
                <div className="absolute inset-0 bg-warm-accent translate-y-full group-hover:translate-y-0 smooth-transition"></div>
                <span className="relative z-10">START BROWSING</span>
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.id} className="flex gap-8 group">
                <Link to={item.url} onClick={onClose} className="w-28 h-28 bg-surface-container rounded-2xl overflow-hidden shrink-0 premium-shadow">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-full h-full object-cover mix-blend-multiply group-hover:scale-110 smooth-transition"
                  />
                </Link>
                <div className="flex flex-col flex-1 py-1">
                  <div className="flex justify-between items-start mb-2">
                    <Link to={item.url} onClick={onClose}>
                      <h3 className="font-display text-lg text-primary leading-tight">{item.name}</h3>
                    </Link>
                  </div>
                  {item.variant && <p className="font-body text-[12px] text-on-surface-variant mb-4 uppercase tracking-widest">{item.variant}</p>}
                  
                  <div className="mt-auto flex justify-between items-center w-full">
                    <div className="flex items-center gap-6">
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity - 1)} 
                        className="text-on-surface-variant hover:text-primary smooth-transition cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-[16px] font-light">remove</span>
                      </button>
                      <span className="font-body text-body-sm text-primary">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity + 1)} 
                        className="text-on-surface-variant hover:text-primary smooth-transition cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-[16px] font-light">add</span>
                      </button>
                    </div>
                    <span className="font-body text-body-md text-primary font-medium">${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="px-10 py-10 bg-surface border-t border-primary/5">
            <div className="flex justify-between items-center mb-6">
              <span className="font-label-sm text-[12px] tracking-[0.2em] text-on-surface-variant uppercase">Subtotal</span>
              <span className="font-body text-xl text-primary font-medium">${cartTotal.toFixed(2)}</span>
            </div>
            
            <Link 
              to="/checkout" 
              onClick={onClose}
              className="group relative w-full flex items-center justify-center py-5 bg-primary text-white font-label-sm tracking-[0.3em] rounded-full overflow-hidden smooth-transition hover:premium-shadow-hover"
            >
              <div className="absolute inset-0 bg-warm-accent translate-y-full group-hover:translate-y-0 smooth-transition"></div>
              <span className="relative z-10 flex items-center gap-3">
                CHECKOUT
                <span className="material-symbols-outlined text-[18px] group-hover:translate-x-2 smooth-transition">east</span>
              </span>
            </Link>
            
            <p className="text-[11px] text-on-surface-variant mt-10 text-center font-body italic">
              Complimentary carbon-neutral fulfillment on this order.
            </p>
          </div>
        )}
      </div>
    </>
  );
}
