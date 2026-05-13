import { TopNavBar } from "../components/TopNavBar";
import { Footer } from "../components/Footer";
import { Link } from "react-router-dom";

export default function Accessories() {
  return (
    <div className="bg-surface text-on-surface antialiased min-h-screen flex flex-col">
      <TopNavBar />
      <main className="w-full px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto pb-section-gap flex-grow">
        {/* Editorial Header */}
        <section className="mt-24 md:mt-32 mb-20 md:mb-32 animate-fade-up">
          <span className="font-label-sm text-warm-accent-dark mb-4 block uppercase tracking-[0.3em]">COLLECTION — 02</span>
          <h1 className="font-display text-[3.5rem] md:text-[5.5rem] text-primary mb-8 tracking-tight leading-[0.9]">
            Personal <span className="italic font-light">Objects</span>.
          </h1>
          <p className="font-body text-body-lg text-on-surface-variant/80 max-w-2xl font-light leading-relaxed">
            Thoughtful details to complete your everyday carry. We apply clinical precision and artisan craftsmanship to the smallest essentials that accompany you through the day.
          </p>
        </section>
        
        {/* PLP Layout: Sidebar + Grid */}
        <div className="flex flex-col lg:grid lg:grid-cols-12 gap-16 items-start">
          {/* Filters Sidebar */}
          <aside className="w-full lg:col-span-3 flex flex-col gap-14 sticky top-40 animate-fade-up [animation-delay:200ms] [animation-fill-mode:forwards] opacity-0">
            {/* Category Filter */}
            <div>
              <h3 className="font-label-sm text-[11px] text-primary uppercase tracking-[0.2em] mb-8 border-b border-primary/5 pb-4">CATEGORY</h3>
              <ul className="flex flex-col gap-4 font-body text-body-sm text-on-surface-variant">
                <li>
                  <label className="flex items-center gap-4 cursor-pointer group">
                    <input defaultChecked className="w-4 h-4 rounded-full border-primary/10 text-primary focus:ring-primary bg-surface transition-all" type="checkbox" />
                    <span className="group-hover:text-primary smooth-transition">Wallets & Folios</span>
                  </label>
                </li>
                <li>
                  <label className="flex items-center gap-4 cursor-pointer group">
                    <input className="w-4 h-4 rounded-full border-primary/10 text-primary focus:ring-primary bg-surface transition-all" type="checkbox" />
                    <span className="group-hover:text-primary smooth-transition">Key Systems</span>
                  </label>
                </li>
                <li>
                  <label className="flex items-center gap-4 cursor-pointer group">
                    <input className="w-4 h-4 rounded-full border-primary/10 text-primary focus:ring-primary bg-surface transition-all" type="checkbox" />
                    <span className="group-hover:text-primary smooth-transition">Digital Tools</span>
                  </label>
                </li>
              </ul>
            </div>
            {/* Material Filter */}
            <div>
              <h3 className="font-label-sm text-[11px] text-primary uppercase tracking-[0.2em] mb-8 border-b border-primary/5 pb-4">MATERIAL</h3>
              <ul className="flex flex-col gap-4 font-body text-body-sm text-on-surface-variant">
                <li>
                  <label className="flex items-center gap-4 cursor-pointer group">
                    <input className="w-4 h-4 rounded-full border-primary/10 text-primary focus:ring-primary bg-surface transition-all" type="checkbox" />
                    <span className="group-hover:text-primary smooth-transition">Vachetta Leather</span>
                  </label>
                </li>
                <li>
                  <label className="flex items-center gap-4 cursor-pointer group">
                    <input defaultChecked className="w-4 h-4 rounded-full border-primary/10 text-primary focus:ring-primary bg-surface transition-all" type="checkbox" />
                    <span className="group-hover:text-primary smooth-transition">Grade 5 Titanium</span>
                  </label>
                </li>
                <li>
                  <label className="flex items-center gap-4 cursor-pointer group">
                    <input className="w-4 h-4 rounded-full border-primary/10 text-primary focus:ring-primary bg-surface transition-all" type="checkbox" />
                    <span className="group-hover:text-primary smooth-transition">Forged Carbon</span>
                  </label>
                </li>
              </ul>
            </div>
          </aside>
          
          {/* Product Grid */}
          <div className="lg:col-span-9 grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-20">
             {[
               { 
                 id: "slim-card-holder", 
                 name: "Slim Card Holder", 
                 variant: "Black Vachetta", 
                 price: "$65", 
                 img: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=800&auto=format&fit=crop&q=80"
               },
               { 
                 id: "brass-key-hook", 
                 name: "Brass Key Hook", 
                 variant: "Hand-Polished", 
                 price: "$35", 
                 img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBq8SGB48J8O_47-E64Lh4z03e9uP-Gst3iCjH-CId_QofQO7v7Z2p8E9V7v2n6E00xJg_QoXw8B1H0Z3FhUjI4G_vE64O-2z3Y4O98Q9F-R_B8eKkL8Fxb7_l2B5YmC3P5xV4M3r4qJ__K9P0A_iFmQnP6xR-Qy4GZ0J03M2I7dYlHnf3qNfXo2u2vI6pZzMvV0vR3kEMd8g"
               },
               { 
                 id: "magnetic-cable-wrap", 
                 name: "Magnetic Wrap", 
                 variant: "High-Grade Silicone", 
                 price: "$15", 
                 img: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=800&auto=format&fit=crop&q=80"
               }
             ].map((product, idx) => (
                <Link 
                  key={product.id}
                  className="group block animate-fade-up" 
                  style={{ animationDelay: `${(idx + 1) * 100}ms`, animationFillMode: 'forwards' }}
                  to={`/product/${product.id}`}
                >
                  <div className="aspect-[4/5] bg-surface-container rounded-3xl mb-8 overflow-hidden relative premium-shadow group-hover:premium-shadow-hover smooth-transition">
                    <img
                      alt={product.name}
                      className="w-full h-full object-cover smooth-transition group-hover:scale-110 mix-blend-multiply"
                      src={product.img}
                    />
                    <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 smooth-transition translate-x-4 group-hover:translate-x-0">
                      <div className="w-10 h-10 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center text-primary shadow-sm hover:bg-primary hover:text-white smooth-transition">
                         <span className="material-symbols-outlined text-[18px]">add</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex justify-between items-start px-2">
                    <div className="flex flex-col gap-2">
                      <h2 className="font-display text-xl text-primary leading-none">{product.name}</h2>
                      <p className="font-body text-[11px] text-on-surface-variant uppercase tracking-[0.2em] font-light">{product.variant}</p>
                    </div>
                    <span className="font-body text-body-md text-primary font-medium">{product.price}</span>
                  </div>
                </Link>
             ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
