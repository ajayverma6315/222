import { Link } from "react-router-dom";
import { TopNavBar } from "../components/TopNavBar";
import { Footer } from "../components/Footer";
import { useCart } from "../contexts/CartContext";

export default function Account() {
  const { addItem } = useCart();
  
  const handleAddToCart = (product: {id: string, name: string, price: number, image: string, variant: string}) => {
    addItem({
      id: product.id,
      name: product.name,
      variant: product.variant,
      price: product.price,
      quantity: 1,
      image: product.image,
      url: `/product/${product.id}`
    });
  };

  return (
    <div className="bg-surface text-primary antialiased min-h-screen flex flex-col">
      <TopNavBar />
      
      {/* Main Content Area */}
      <main className="flex-grow w-full max-w-[1400px] mx-auto px-margin-mobile md:px-margin-desktop mb-40 grid grid-cols-1 lg:grid-cols-12 gap-24 pt-48">
        {/* Sidebar Navigation */}
        <aside className="lg:col-span-3 hidden lg:flex flex-col gap-12 sticky top-48 h-fit">
          <div className="flex flex-col gap-4">
            <span className="font-label-sm text-[10px] text-warm-accent-dark uppercase tracking-[0.4em] mb-6 block">SOCIETY PORTAL</span>
            <Link className="flex items-center gap-4 py-3 px-6 rounded-2xl bg-white text-primary premium-shadow font-display text-lg smooth-transition" to="/account">
              <span className="material-symbols-outlined font-extralight">dashboard</span>
              Overview
            </Link>
            {[
              { label: "Order History", icon: "receipt_long" },
              { label: "Refined List", icon: "favorite" },
              { label: "Saved Locales", icon: "location_on" },
              { label: "Vault Settings", icon: "settings" }
            ].map((link) => (
              <Link key={link.label} className="flex items-center gap-4 py-3 px-6 rounded-2xl text-on-surface-variant/60 hover:text-primary hover:bg-white/50 smooth-transition font-display text-lg" to="/account">
                <span className="material-symbols-outlined font-extralight text-[22px]">{link.icon}</span>
                {link.label}
              </Link>
            ))}
          </div>
          <div className="pt-8 border-t border-primary/5">
            <Link className="flex items-center gap-4 py-3 px-6 rounded-2xl text-error/60 hover:text-error hover:bg-error/5 smooth-transition font-display text-lg" to="/">
              <span className="material-symbols-outlined font-extralight">logout</span>
              Sign Out
            </Link>
          </div>
        </aside>

        {/* Dashboard Canvas */}
        <div className="lg:col-span-9 flex flex-col gap-24">
          {/* Welcome Header */}
          <section className="animate-fade-up">
            <span className="font-label-sm text-warm-accent-dark mb-4 block uppercase tracking-[0.3em]">WELCOME BACK</span>
            <h1 className="font-display text-[4rem] md:text-[5rem] text-primary leading-none tracking-tight mb-6">Alex <span className="italic font-light">Vanguard</span>.</h1>
            <p className="font-body text-on-surface-variant max-w-2xl font-light text-lg leading-relaxed">Manage your acquisitions, update your digital vault, and explore curated selections tailored to your specific aesthetic.</p>
          </section>

          {/* Active Order Status */}
          <section className="bg-white rounded-[3rem] p-12 premium-shadow border border-primary/5 group animate-fade-up [animation-delay:200ms] [animation-fill-mode:forwards] opacity-0">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-16 gap-8">
              <div>
                <div className="flex items-center gap-6 mb-4">
                  <h2 className="font-display text-3xl text-primary">In-Transit Acquisition</h2>
                  <span className="bg-warm-accent/10 text-warm-accent-dark px-4 py-2 rounded-full font-label-sm text-[10px] uppercase tracking-widest border border-warm-accent/20">LOGISTICS STAGE 03</span>
                </div>
                <p className="font-body text-on-surface-variant font-light tracking-wide uppercase text-xs opacity-50">Order #LM-8492-XT • Registered May 10, 2026</p>
              </div>
              <button className="bg-primary text-white px-10 py-4 rounded-full font-label-sm text-[11px] hover:bg-warm-accent-dark smooth-transition uppercase tracking-[0.3em]">TRACK DISPATCH</button>
            </div>
            
            {/* Minimalist Tracking Timeline */}
            <div className="relative w-full h-px bg-primary/10 mb-12">
              <div className="absolute top-0 left-0 h-full bg-warm-accent w-2/3"></div>
              {[0, 33, 66, 100].map((pos, i) => (
                <div 
                  key={i}
                  className={`absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full border border-white smooth-transition ${i <= 2 ? 'bg-warm-accent scale-125' : 'bg-primary/10'}`}
                  style={{ left: `${pos}%` }}
                >
                  {i === 2 && <div className="absolute inset-0 bg-warm-accent rounded-full animate-ping opacity-30"></div>}
                </div>
              ))}
            </div>
            <div className="flex justify-between text-[10px] font-label-sm tracking-[0.2em] uppercase mb-16">
              <span className="text-primary opacity-30">Registered</span>
              <span className="text-primary opacity-30">Processing</span>
              <span className="text-warm-accent-dark font-medium">In Transit</span>
              <span className="text-primary opacity-30">Arrived</span>
            </div>

            {/* Order Item */}
            <div className="flex items-center gap-10 p-8 rounded-[2rem] bg-surface-container-low/20 border border-primary/5">
              <div className="w-32 h-32 bg-white rounded-2xl overflow-hidden premium-shadow-sm p-4">
                <img 
                  alt="Lumen Weekend Bag" 
                  className="w-full h-full object-cover mix-blend-multiply" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCPK5F3gm3mXzkeD6BjZy28CML5JEGOsPjaHOGugrn_Xr6NXXdsTjds-A0kC74Wivg6p6WELTu7_xpDbt3svjniIFAXnZP660QRDEKq9ySkNZsznHG8I-vCAcW0jyJMnFPWkK0_o1gA4hphvtTVd_EJ8fovsMgGmk70KMbnY5LlC7BiBgkIrdhRioQEx5ew7o5HpdvkLFZHm65xZO_5_kwsYtgSbkzGSVQ_E9brKblwCcsLjUX5wbFeqked6yX8hh3uu0RzDxtt5As" 
                />
              </div>
              <div className="flex-grow">
                <h3 className="font-display text-2xl text-primary mb-2">The Weekender <span className="italic font-light">Duffel</span></h3>
                <p className="font-body text-on-surface-variant font-light mb-4 uppercase text-xs tracking-widest opacity-60">Matte Black / Grain Leather</p>
                <p className="font-label-sm text-[10px] text-primary tracking-widest">QUANTITY: 01</p>
              </div>
              <div className="text-right">
                <p className="font-display text-2xl text-primary">$345.00</p>
              </div>
            </div>
          </section>

          {/* Curated Recommendations (Bento Grid) */}
          <section className="fade-up delay-200">
            <div className="flex justify-between items-end mb-6">
              <div>
                <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary mb-2">Curated for You</h2>
                <p className="font-body-lg text-body-lg text-on-surface-variant">Selections based on your minimalist style.</p>
              </div>
              <Link className="hidden md:flex items-center gap-2 text-primary font-label-sm text-label-sm hover:opacity-70 transition-opacity duration-300 uppercase tracking-widest" to="/travel">
                View All <span className="material-symbols-outlined">arrow_forward</span>
              </Link>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Product Card 1 */}
              <div className="group relative bg-surface-container-lowest rounded-2xl overflow-hidden shadow-[0_2px_20px_-4px_rgba(0,0,0,0.03)] border border-outline-variant/10 hover:shadow-[0_8px_40px_-4px_rgba(0,0,0,0.06)] transition-all duration-500">
                <div className="aspect-[4/3] w-full overflow-hidden bg-surface-variant relative">
                  <img 
                    alt="Tech Stand" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDU8IJBYnB4bj2P-i0KCcZiScBNHvDpzocrdA0FyP-l8T06lecbAxj29VaAAX5lLAWThfx0X82Cz4BxQCVQJjhuhskRlULjr-ewuqRQ7Hqqb7zSxo7V3U4ztjKpN-KMn2byI15Vq3xTiALZ_aFHJAZv6DNmbWlZWssZ_aqgRl0Qf9ajvssIY3FNRr7lUS8rtXBamyQdFuHb5ZV237Ab15ICRHpSUfBuTnghzvFqYilPYXaHTSzVYqEQLzBDnzNfzAQGoKmwGtV5JWY" 
                  />
                  <button className="absolute top-4 right-4 w-10 h-10 bg-surface-container-lowest/80 backdrop-blur-sm rounded-full flex items-center justify-center text-on-surface-variant hover:text-primary hover:bg-surface-container-lowest transition-all duration-300 shadow-sm cursor-pointer">
                    <span className="material-symbols-outlined">favorite_border</span>
                  </button>
                </div>
                <div className="p-6">
                  <h3 className="font-headline-md text-[24px] !leading-normal text-primary mb-1">Aluminum Lift Stand</h3>
                  <p className="font-body-md text-body-md text-on-surface-variant mb-4">Ergonomic elevation for modern workspaces.</p>
                  <div className="flex justify-between items-center">
                    <span className="font-body-lg text-body-lg text-primary">$85.00</span>
                    <button onClick={() => handleAddToCart({ id: 'aluminum-lift-stand', name: 'Aluminum Lift Stand', price: 85.00, image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDU8IJBYnB4bj2P-i0KCcZiScBNHvDpzocrdA0FyP-l8T06lecbAxj29VaAAX5lLAWThfx0X82Cz4BxQCVQJjhuhskRlULjr-ewuqRQ7Hqqb7zSxo7V3U4ztjKpN-KMn2byI15Vq3xTiALZ_aFHJAZv6DNmbWlZWssZ_aqgRl0Qf9ajvssIY3FNRr7lUS8rtXBamyQdFuHb5ZV237Ab15ICRHpSUfBuTnghzvFqYilPYXaHTSzVYqEQLzBDnzNfzAQGoKmwGtV5JWY', variant: 'Matte Silver' })} className="w-10 h-10 rounded-full border border-outline-variant flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-on-primary transition-colors duration-300 cursor-pointer">
                      <span className="material-symbols-outlined">add</span>
                    </button>
                  </div>
                </div>
              </div>
              
              {/* Product Card 2 */}
              <div className="group relative bg-surface-container-lowest rounded-2xl overflow-hidden shadow-[0_2px_20px_-4px_rgba(0,0,0,0.03)] border border-outline-variant/10 hover:shadow-[0_8px_40px_-4px_rgba(0,0,0,0.06)] transition-all duration-500">
                <div className="aspect-[4/3] w-full overflow-hidden bg-surface-variant relative">
                  <img 
                    alt="Headphones" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuAOwK48HH-r3DN2zKdifP_iMUcsx0HSSiwcjWNAYjwnB3lAs_dEY_BPHyjkB26rSwIZUpizaGKxmpZW_vynZaEyoKK9kVWhH27fomunLbkXKsO2EZvt3LGHS_Lt2_m4GPTc2Rq_1xjy-JutjiSchok3sX2ptnrmbgDihU5uSQw0frluPue7mkRmDFNZF2OiMrdan4227vzEOHdOTQHo31p8g793NuozlSpKhhYn0SURX4OBtgsIpj8P0Mn51Thzya40rna7UBuWsLM" 
                  />
                  <button className="absolute top-4 right-4 w-10 h-10 bg-surface-container-lowest/80 backdrop-blur-sm rounded-full flex items-center justify-center text-on-surface-variant hover:text-primary hover:bg-surface-container-lowest transition-all duration-300 shadow-sm cursor-pointer">
                    <span className="material-symbols-outlined">favorite_border</span>
                  </button>
                </div>
                <div className="p-6">
                  <h3 className="font-headline-md text-[24px] !leading-normal text-primary mb-1">Aura Over-Ear Audio</h3>
                  <p className="font-body-md text-body-md text-on-surface-variant mb-4">Immersive sound in a minimal silhouette.</p>
                  <div className="flex justify-between items-center">
                    <span className="font-body-lg text-body-lg text-primary">$295.00</span>
                    <button onClick={() => handleAddToCart({ id: 'aura-over-ear-audio', name: 'Aura Over-Ear Audio', price: 295.00, image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAOwK48HH-r3DN2zKdifP_iMUcsx0HSSiwcjWNAYjwnB3lAs_dEY_BPHyjkB26rSwIZUpizaGKxmpZW_vynZaEyoKK9kVWhH27fomunLbkXKsO2EZvt3LGHS_Lt2_m4GPTc2Rq_1xjy-JutjiSchok3sX2ptnrmbgDihU5uSQw0frluPue7mkRmDFNZF2OiMrdan4227vzEOHdOTQHo31p8g793NuozlSpKhhYn0SURX4OBtgsIpj8P0Mn51Thzya40rna7UBuWsLM', variant: 'Matte Black' })} className="w-10 h-10 rounded-full border border-outline-variant flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-on-primary transition-colors duration-300 cursor-pointer">
                      <span className="material-symbols-outlined">add</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
