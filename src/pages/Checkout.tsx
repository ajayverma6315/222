import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { TopNavBar } from "../components/TopNavBar";
import { Footer } from "../components/Footer";
import { useCart } from "../contexts/CartContext";

export default function Checkout() {
  const { items, cartTotal } = useCart();
  const navigate = useNavigate();

  const handlePayNow = (e: React.MouseEvent) => {
    e.preventDefault();
    // Simulate checkout process
    setTimeout(() => {
      navigate('/order-confirmation');
    }, 1000);
  };

  const tax = cartTotal * 0.09; // 9% tax example
  const total = cartTotal + tax;

  return (
    <div className="bg-surface text-on-surface antialiased min-h-screen flex flex-col">
      <TopNavBar />
      
      <main className="flex-grow w-full max-w-[1400px] mx-auto px-margin-mobile md:px-margin-desktop py-40 grid grid-cols-1 lg:grid-cols-12 gap-24 pt-48 items-start">
        
        {/* Left Column: Form */}
        <div className="lg:col-span-7 space-y-20">
          
          {/* Header */}
          <div className="fade-up">
            <span className="font-label-sm text-warm-accent-dark mb-4 block">TRANSACITON</span>
            <h1 className="font-display text-[4rem] md:text-[5rem] text-primary mb-6 tracking-tight leading-none">Checkout.</h1>
            <p className="font-body text-on-surface-variant font-light text-lg">Already have an account? <Link to="/account" className="text-warm-accent-dark hover:underline transition-colors font-medium">Log in</Link></p>
          </div>

          <form className="space-y-20 fade-up [animation-delay:200ms] [animation-fill-mode:forwards] opacity-0">
            {/* Contact Info */}
            <section>
              <div className="flex items-center gap-6 mb-8">
                 <span className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-display text-sm">1</span>
                 <h2 className="font-display text-3xl text-primary">Contact Information</h2>
              </div>
              <div className="space-y-6">
                <div className="group flex flex-col">
                  <label htmlFor="email" className="font-label-sm text-[10px] text-on-surface-variant uppercase tracking-[0.3em] mb-3 group-focus-within:text-warm-accent-dark smooth-transition">Email Address</label>
                  <input 
                    type="email" 
                    id="email" 
                    className="w-full bg-white border border-primary/5 rounded-2xl py-5 px-8 focus:outline-none focus:ring-1 focus:ring-warm-accent/30 focus:border-warm-accent/30 smooth-transition font-body-md text-primary placeholder:text-on-surface-variant/20 premium-shadow"
                    placeholder="ENTER YOUR EMAIL"
                  />
                </div>
                <div className="flex items-center gap-4 px-2">
                  <input type="checkbox" id="newsletter" className="rounded-full border-primary/10 text-primary focus:ring-warm-accent w-6 h-6 cursor-pointer smooth-transition" />
                  <label htmlFor="newsletter" className="font-body text-sm text-on-surface-variant cursor-pointer font-light">Email me with news and dispatches</label>
                </div>
              </div>
            </section>

            {/* Shipping Address */}
            <section>
              <div className="flex items-center gap-6 mb-10">
                 <span className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-display text-sm">2</span>
                 <h2 className="font-display text-3xl text-primary">Shipping Integrity</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="flex flex-col group">
                  <label htmlFor="firstName" className="font-label-sm text-[10px] text-on-surface-variant uppercase tracking-[0.3em] mb-3 group-focus-within:text-warm-accent-dark">First Name</label>
                  <input 
                    type="text" 
                    id="firstName" 
                    className="w-full bg-white border border-primary/5 rounded-2xl py-5 px-8 focus:outline-none focus:ring-1 focus:ring-warm-accent/30 focus:border-warm-accent/30 smooth-transition font-body text-primary premium-shadow"
                  />
                </div>
                <div className="flex flex-col group">
                  <label htmlFor="lastName" className="font-label-sm text-[10px] text-on-surface-variant uppercase tracking-[0.3em] mb-3 group-focus-within:text-warm-accent-dark">Last Name</label>
                  <input 
                    type="text" 
                    id="lastName" 
                    className="w-full bg-white border border-primary/5 rounded-2xl py-5 px-8 focus:outline-none focus:ring-1 focus:ring-warm-accent/30 focus:border-warm-accent/30 smooth-transition font-body text-primary premium-shadow"
                  />
                </div>
                <div className="flex flex-col md:col-span-2 group">
                  <label htmlFor="address" className="font-label-sm text-[10px] text-on-surface-variant uppercase tracking-[0.3em] mb-3 group-focus-within:text-warm-accent-dark">Primary Address</label>
                  <input 
                    type="text" 
                    id="address" 
                    className="w-full bg-white border border-primary/5 rounded-2xl py-5 px-8 focus:outline-none focus:ring-1 focus:ring-warm-accent/30 focus:border-warm-accent/30 smooth-transition font-body text-primary premium-shadow placeholder:text-on-surface-variant/20"
                    placeholder="STREET ADDRESS OR P.O. BOX"
                  />
                </div>
                <div className="flex flex-col group">
                  <label htmlFor="city" className="font-label-sm text-[10px] text-on-surface-variant uppercase tracking-[0.3em] mb-3 group-focus-within:text-warm-accent-dark">City</label>
                  <input 
                    type="text" 
                    id="city" 
                    className="w-full bg-white border border-primary/5 rounded-2xl py-5 px-8 focus:outline-none focus:ring-1 focus:ring-warm-accent/30 focus:border-warm-accent/30 smooth-transition font-body text-primary premium-shadow"
                  />
                </div>
                <div className="flex flex-col group">
                  <label htmlFor="zip" className="font-label-sm text-[10px] text-on-surface-variant uppercase tracking-[0.3em] mb-3 group-focus-within:text-warm-accent-dark">ZIP Code</label>
                  <input 
                    type="text" 
                    id="zip" 
                    className="w-full bg-white border border-primary/5 rounded-2xl py-5 px-8 focus:outline-none focus:ring-1 focus:ring-warm-accent/30 focus:border-warm-accent/30 smooth-transition font-body text-primary premium-shadow"
                  />
                </div>
              </div>
            </section>

            {/* Payment */}
            <section>
              <div className="flex items-center gap-6 mb-10">
                 <span className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-display text-sm">3</span>
                 <h2 className="font-display text-3xl text-primary">Payment Security</h2>
              </div>
              
              <div className="rounded-[2.5rem] overflow-hidden bg-white premium-shadow border border-primary/5">
                <div className="flex items-center gap-6 p-8 border-b border-primary/5 bg-surface-container-low/20">
                  <input type="radio" id="credit" name="paymentMethod" className="text-primary focus:ring-warm-accent w-6 h-6 cursor-pointer" defaultChecked />
                  <label htmlFor="credit" className="font-display text-xl text-primary flex-1 cursor-pointer">Credit Card</label>
                  <div className="flex gap-3">
                    <div className="w-12 h-8 bg-surface-container/50 rounded-lg flex items-center justify-center text-[8px] font-bold tracking-widest text-primary/60 border border-primary/5">VISA</div>
                    <div className="w-12 h-8 bg-surface-container/50 rounded-lg flex items-center justify-center text-[8px] font-bold tracking-widest text-primary/60 border border-primary/5">MC</div>
                    <div className="w-12 h-8 bg-surface-container/50 rounded-lg flex items-center justify-center text-[8px] font-bold tracking-widest text-primary/60 border border-primary/5">AMEX</div>
                  </div>
                </div>
                
                <div className="p-10 space-y-8">
                  <div className="flex flex-col group">
                    <input 
                      type="text" 
                      className="w-full bg-surface-container/30 border border-transparent rounded-2xl py-5 px-8 focus:outline-none focus:ring-1 focus:ring-warm-accent/30 focus:bg-white smooth-transition font-body text-primary placeholder:text-on-surface-variant/30"
                      placeholder="CARD NUMBER"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-8">
                    <input 
                      type="text" 
                      className="w-full bg-surface-container/30 border border-transparent rounded-2xl py-5 px-8 focus:outline-none focus:ring-1 focus:ring-warm-accent/30 focus:bg-white smooth-transition font-body text-primary placeholder:text-on-surface-variant/30"
                      placeholder="EXPIRATION (MM / YY)"
                    />
                    <input 
                      type="text" 
                      className="w-full bg-surface-container/30 border border-transparent rounded-2xl py-5 px-8 focus:outline-none focus:ring-1 focus:ring-warm-accent/30 focus:bg-white smooth-transition font-body text-primary placeholder:text-on-surface-variant/30"
                      placeholder="SECURITY CODE"
                    />
                  </div>
                </div>
              </div>
            </section>
            
            <div className="pt-10 flex justify-end">
              <button 
                onClick={handlePayNow}
                className="group relative w-full md:w-auto inline-flex items-center justify-center px-16 py-6 bg-primary text-white font-label-sm text-[11px] uppercase tracking-[0.4em] rounded-full smooth-transition hover:bg-warm-accent-dark overflow-hidden disabled:opacity-30"
                disabled={items.length === 0}
              >
                <span className="relative z-10">PLACE ORDER</span>
              </button>
            </div>
            
          </form>
        </div>

        {/* Right Column: Order Summary */}
        <div className="lg:col-span-5 fade-up [animation-delay:400ms] [animation-fill-mode:forwards] opacity-0 mt-12 lg:mt-0 sticky top-48">
          <div className="bg-white rounded-[3rem] p-12 premium-shadow border border-primary/5">
            <div className="flex items-center justify-between mb-10 pb-6 border-b border-primary/5">
                 <h2 className="font-display text-3xl text-primary">Your Selection</h2>
                 <span className="font-body text-xs text-on-surface-variant opacity-40 uppercase tracking-widest">{items.length} ITEMS</span>
            </div>
            
            {/* Items */}
            <div className="space-y-8 mb-10 pb-10 border-b border-primary/5 max-h-[400px] overflow-y-auto pr-4 custom-scrollbar">
              {items.length === 0 ? (
                <p className="text-on-surface-variant text-body-md font-light">Your selection is empty.</p>
              ) : (
                items.map(item => (
                  <div key={item.id} className="flex gap-8 group">
                    <div className="w-24 h-32 bg-surface-container rounded-2xl overflow-hidden shrink-0 relative premium-shadow-sm">
                      <img 
                        src={item.image} 
                        alt={item.name} 
                        className="w-full h-full object-cover mix-blend-multiply smooth-transition group-hover:scale-110"
                      />
                      <span className="absolute -top-3 -right-3 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center font-label-sm text-[10px] shadow-lg">
                        {item.quantity}
                      </span>
                    </div>
                    <div className="flex-1 py-1">
                      <h4 className="font-display text-xl text-primary mb-2">{item.name}</h4>
                      {item.variant && <p className="font-body text-xs text-on-surface-variant mb-3 uppercase tracking-widest font-light">{item.variant}</p>}
                      <p className="font-body font-medium text-primary">${(item.price * item.quantity).toFixed(2)}</p>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Totals */}
            <div className="space-y-6 font-body text-on-surface-variant font-light mb-10">
              <div className="flex justify-between items-center">
                <span className="text-sm uppercase tracking-widest opacity-60">Subtotal</span>
                <span className="text-primary font-medium">${cartTotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center text-sm uppercase tracking-widest">
                <span className="opacity-60">Shipping</span>
                <span className="text-warm-accent-dark font-medium">Complimentary</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm uppercase tracking-widest opacity-60">Taxation</span>
                <span className="text-primary font-medium">${tax.toFixed(2)}</span>
              </div>
            </div>
            
            <div className="flex justify-between items-end pt-10 border-t border-primary/10">
              <div>
                 <span className="font-label-sm text-[10px] text-on-surface-variant uppercase tracking-[0.3em] block mb-2 opacity-60">TOTAL PAYABLE</span>
                 <span className="font-display text-5xl text-primary tracking-tighter">${total.toFixed(2)}</span>
              </div>
              <span className="font-body text-xs text-on-surface-variant uppercase tracking-widest opacity-40 mb-2">USD CURRENCY</span>
            </div>
          </div>
        </div>

      </main>

      <Footer />
    </div>
  );
}
