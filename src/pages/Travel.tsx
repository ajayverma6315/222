import { TopNavBar } from "../components/TopNavBar";
import { Footer } from "../components/Footer";
import { Link } from "react-router-dom";

export default function Travel() {
  return (
    <>
      <TopNavBar />
      <main className="w-full px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto pb-section-gap">
        {/* Editorial Header */}
        <section className="mt-24 md:mt-32 mb-20 md:mb-32 animate-fade-up">
          <span className="font-label-sm text-warm-accent-dark mb-4 block uppercase tracking-[0.3em]">COLLECTION — 01</span>
          <h1 className="font-display text-[3.5rem] md:text-[5.5rem] text-primary mb-8 tracking-tight leading-[0.9]">
            Travel & <span className="italic font-light">Movement</span>.
          </h1>
          <p className="font-body text-body-lg text-on-surface-variant/80 max-w-2xl font-light leading-relaxed">
            Curated essentials designed for the modern journey. We blend resilient, technical materials with a minimalist aesthetic to create tools that bring clarity to your travels.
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
                    <span className="group-hover:text-primary smooth-transition">Carry-On Systems</span>
                  </label>
                </li>
                <li>
                  <label className="flex items-center gap-4 cursor-pointer group">
                    <input className="w-4 h-4 rounded-full border-primary/10 text-primary focus:ring-primary bg-surface transition-all" type="checkbox" />
                    <span className="group-hover:text-primary smooth-transition">Checked Elements</span>
                  </label>
                </li>
                <li>
                  <label className="flex items-center gap-4 cursor-pointer group">
                    <input className="w-4 h-4 rounded-full border-primary/10 text-primary focus:ring-primary bg-surface transition-all" type="checkbox" />
                    <span className="group-hover:text-primary smooth-transition">Weekenders</span>
                  </label>
                </li>
                <li>
                  <label className="flex items-center gap-4 cursor-pointer group">
                    <input className="w-4 h-4 rounded-full border-primary/10 text-primary focus:ring-primary bg-surface transition-all" type="checkbox" />
                    <span className="group-hover:text-primary smooth-transition">Organization</span>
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
                    <span className="group-hover:text-primary smooth-transition">Aerospace Polycarbonate</span>
                  </label>
                </li>
                <li>
                  <label className="flex items-center gap-4 cursor-pointer group">
                    <input defaultChecked className="w-4 h-4 rounded-full border-primary/10 text-primary focus:ring-primary bg-surface transition-all" type="checkbox" />
                    <span className="group-hover:text-primary smooth-transition">1680D Ballistic Nylon</span>
                  </label>
                </li>
                <li>
                  <label className="flex items-center gap-4 cursor-pointer group">
                    <input className="w-4 h-4 rounded-full border-primary/10 text-primary focus:ring-primary bg-surface transition-all" type="checkbox" />
                    <span className="group-hover:text-primary smooth-transition">Vachetta Leather</span>
                  </label>
                </li>
              </ul>
            </div>
          </aside>
          
          {/* Product Grid */}
          <div className="lg:col-span-9 grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-20">
            {[
              { 
                id: "core-carry-on", 
                name: "The Core Carry-On", 
                variant: "Matte Obsidian", 
                price: "$295", 
                img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBWHNgZ5UBwwUUnnVRPEV4tYl84oT2YSePxCHAuoc_HsWP6Fz5fojPA7AP-myWgvRXGqQrfeGYTfrrwN_UrEr9rtBNqyeUebGjo3myEtGXWRCr1-BlHZvZqk0FMqse7TQtTr-OfcHQ_ccwycttsd9MFF98ofahVzZg5YfDSwteGs8g7CMAmBW99XYe_Kvufufu4AuFf5_x3obbVECoQbl6YTmRd6bhfokUiCbMc28w6G3sRwHdOvtsDMW1OzbxxEJv9_YB07-qPOiI"
              },
              { 
                id: "canvas-weekender", 
                name: "Canvas Weekender", 
                variant: "Sand / Espresso", 
                price: "$220", 
                img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBELDIFk1bqxhY0Kkcihz9aXDW5UeOF2QHxsCY2MnTQUzhoMmDCfRTk0xilackQdDZuRaLFo9CnNn501jsm2uyBqhA9_fsqBbBA9o7_h-G_20w5ZSeJrvygp8iLPXScGmz49HNxoNaeNrrcpbZLHV2Y-i0YFDJcS-t1Tz16P_v7e65Si3Y2CgHub6o_EnX3kxUHp67IdpaYsdLxCSy1Q5IZ53ts2dyzHqlMClz_T0A_WMwJnCBFmdWgT5OiLMhUs9nkcefSDHU3Lb0"
              },
              { 
                id: "compression-cube-set", 
                name: "Compression Set", 
                variant: "Slate Gray", 
                price: "$65", 
                img: "https://lh3.googleusercontent.com/aida-public/AB6AXuA8oZcjbEhnK2n-ff5KqbNphFhBH72BjNuHWck8q6IxDJtNBPaWj3DqFWhCtLXlVgq9LfWEQxq57y-ELJL8QaTSFAUIFeavWnCbUorCXVBuh5wtPcOmUAHN0pT5YZjYWFUGmxyC-BzfZv-UgUAusZZSNCFf2RRiodzJz9C9mbmhFDgq4cxIFzjdhCKMaRHoJ8iUzxz_l46L7e6O5zRMAM1lNC2vyRjF0lz9e30qSm3toVzi0hvjY_Ec_MV6Gb7a0rj9wkJyPDUnWZM"
              },
              { 
                id: "tech-organizer", 
                name: "Tech Organizer", 
                variant: "Ballistic Nylon", 
                price: "$85", 
                img: "https://lh3.googleusercontent.com/aida-public/AB6AXuB7CVPjZBGRU444piFkYbuXJxSBvK1cHGyhI8J_FSO6623oRodCE71jf1U0HhORjfybObAGSsF9qQ6wI8tV2BESAxX5D1a5hmv6XdYXCJCKb_3dzVwWpX5FQZKkBNxqXohjewZjgNyreiSffcokaM_Ug0THtS_4Win44Q2AEM0LsXamvrWsdcTEM_v85XJbz5jozZyrEpOaQJ9nqiSsJWIURi9pVuctlSmKyaW__bnycdl3IFOu-EjQepz8sBZyR8EplrZ8Rg9XDtw"
              },
              { 
                id: "day-tote", 
                name: "The Day Tote", 
                variant: "Pebbled Black", 
                price: "$310", 
                img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDF-ZGfTpVFrP8QylcgoOXqxv6pVU-KHBPZelIEJSKtIbdgUPEOjC8R2k3cLpXjuYlb-n_JvEoYPToma9Zh3skfk8KW2RPoIjbFXSs2c2szpmULwkR89NlukPJfIRtgrarm5bBYiQ553JJqY3-ft6_Abopd01ufKHhjMBD-8z1Qwhe-fRsfV7UW1GyvQFMzIngCeJplrYA5nGRXegFXvtBQq0UnjF4jJ5hDK-ryJQ_sClPCZx4fH4I_y-YMAjGwl3rXhu9qkdXVNLs"
              },
              { 
                id: "passport-folio", 
                name: "Passport Folio", 
                variant: "Cognac Leather", 
                price: "$125", 
                img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBb_ph18edQguk2t7k9y-sT68NbYQH4C3sIoyVLLaLEU6TaCdgZkUkpYy96mhXBtLZA1Kmr_MGJ5ghkWm2KBJ1HRnaouwbvN7-PHLnkE1BUgQIYo2qwOA5sGaM2ijKtOPPPS9tYVluS6b-qbPcltwo57G1G75derBfH3XTNVwFCQNPnHJGgrXll7EdeD3U7KZUn04ATw-we0FoSWIm_-SAwuL1_E89iqzGU6zbqY9XYhIcT2CEOc6C4CuQyYg6guSXfI9XULGp46WU"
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
                    className="w-full h-full object-cover smooth-transition group-hover:scale-110"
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
    </>
  );
}
