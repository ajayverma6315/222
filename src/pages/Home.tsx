import { Link } from "react-router-dom";
import { TopNavBar } from "../components/TopNavBar";
import { Footer } from "../components/Footer";

export default function Home() {
  return (
    <>
      <TopNavBar variant="transparent" />
      <main>
        {/* Hero Section */}
        <section className="relative w-full h-[98vh] min-h-[750px] flex items-center justify-center bg-surface mb-section-gap overflow-hidden">
          <div className="absolute inset-0">
            <img
              alt="Minimalist Lifestyle Setup"
              className="w-full h-full object-cover object-center opacity-90 scale-[1.02] transform hover:scale-105 transition-transform duration-[10s] ease-out"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAqKssnaxVbqv78b2SPMDcHUeWh5lzti049mIO4GSwD-FbzG9I5VnCfFC5F0FInuVxPUIQUBJGJySdfcXxcX0dKYLYIA6RbDgtnpLFjpYQxqB59ROF3Ejas74CxO-rxubdhBfM3Dk5iWQV_zIlLOAzPVVTvil66OT-8volFsmkmwesFlA_5gJrEG_Za6UmCG13PVgFE3mDhxJoRPgfOxjHbAL-D_VuLyNQk5boEPzYv5bxLb0uY8L14msi9mS9Yfn5VDRnw4bEba9M"
            />
            {/* Soft Depth Layers */}
            <div className="absolute inset-0 bg-gradient-to-b from-primary/30 via-transparent to-surface"></div>
            <div className="absolute inset-0 bg-[#35322E]/10 mix-blend-multiply"></div>
          </div>
          
          <div className="relative z-10 text-center px-margin-mobile md:px-margin-desktop max-w-4xl mx-auto flex flex-col items-center animate-fade-up">
            <span className="font-label-sm text-white/80 mb-8 tracking-[0.3em] opacity-0 animate-fade-up [animation-delay:200ms] [animation-fill-mode:forwards]">LUMEN — EST. 2024</span>
            <h1 className="font-display text-[3.5rem] md:text-[6.5rem] text-white mb-8 tracking-[-0.04em] leading-[0.95] md:-translate-x-4">
              Better <span className="italic font-light opacity-90">Living</span>,<br />Through Intent.
            </h1>
            <p className="font-body text-body-lg text-white/85 mb-14 max-w-lg mx-auto font-light leading-relaxed opacity-0 animate-fade-up [animation-delay:400ms] [animation-fill-mode:forwards]">
              A collection of curated essentials designed to bring clarity and focus to your modern daily routines.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 opacity-0 animate-fade-up [animation-delay:600ms] [animation-fill-mode:forwards]">
              <Link
                className="group relative inline-flex items-center justify-center bg-white text-primary px-12 py-5 rounded-full font-label-sm tracking-widest overflow-hidden transition-all duration-700 hover:tracking-[0.2em]"
                to="/travel"
              >
                <span className="relative z-10">EXPLORE COLLECTION</span>
                <div className="absolute inset-0 bg-warm-accent translate-y-full group-hover:translate-y-0 transition-transform duration-700 ease-out"></div>
              </Link>
            </div>
          </div>
        </section>

        {/* Premium Category Grid (Bento Style) */}
        <section className="max-w-[1600px] mx-auto px-margin-mobile md:px-margin-desktop mb-section-gap">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
            {/* Travel (Large, spans 7 cols on desktop) */}
            <Link
              className="group relative overflow-hidden bg-warm-accent-light md:col-span-7 h-[600px] lg:h-[700px] flex items-end p-12 smooth-transition premium-shadow hover:premium-shadow-hover rounded-2xl"
              to="/travel"
            >
              <img
                className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-110 smooth-transition mix-blend-multiply opacity-85"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDxzfKqARKW1Fu5iOA5f0sfrdqX8ykyPcqeUiDt5GhJE7Or8PORfP7D2fa7RJevyZu36_mFnrc8P5jZGc73ZYZVxfT_HaMgwIBPw5bsglGexvYsOAHK7THRIB1MDv_4lWhZr-CQzvynv47GxfmOKqXDSSATkt_vDh2XZC6_ZQm1-MRsHqs8zy1elGN5kyVInlwcNtYGtpuPu1njv4wowCNXCOWwzDGWqTu4zaXwD-Ln45y8yq7iOAIxC6Wn1COzIDx_45I2fkLRnsg"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 smooth-transition"></div>
              <div className="relative z-10 flex flex-col items-start w-full translate-y-4 group-hover:translate-y-0 smooth-transition">
                <span className="font-label-sm text-white/80 mb-4 opacity-0 group-hover:opacity-100 smooth-transition delay-100">CARRY SYSTEMS</span>
                <div className="flex justify-between items-end w-full">
                  <h2 className="font-display text-[2.5rem] md:text-[3.5rem] text-white leading-none">Travel Essentials</h2>
                  <span className="material-symbols-outlined text-white text-[32px] group-hover:translate-x-2 smooth-transition font-extralight">east</span>
                </div>
              </div>
            </Link>

            {/* Smaller Categories Column */}
            <div className="md:col-span-5 flex flex-col gap-10">
              {/* Accessories */}
              <Link className="group relative overflow-hidden bg-surface-container h-[280px] lg:h-1/2 flex items-end p-10 smooth-transition premium-shadow hover:premium-shadow-hover rounded-2xl" to="/accessories">
                <img
                  className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-110 smooth-transition opacity-85 mix-blend-multiply"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDt1JrY3CmPdYWQOjzrG6_PGg83YXHOoJT1sStb5yKIJYEPN1rvxvww8gvp45sO1LJuEPi4dvkQQvqI8rI0LTkR0ZP7hQmMLu7AUvOcuA_iiji5vHQmevcye0dVstgKuXFq1NXD3nBksti9yNy1Bg42VTVBYeFY1PVN3yCpU8lKoZ55El6s9b01DzdZlBDPLrq8Z01p8JnJQzLeMPLWSBSqbaPGbmsrgBHy7qDmh-fb7az5iTvmZ-oBPueAHYWxLocvuK829hdbbmk"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/50 to-transparent opacity-100 md:opacity-0 group-hover:opacity-100 smooth-transition"></div>
                <div className="relative z-10 w-full flex justify-between items-end">
                  <h3 className="font-display text-2xl text-white md:text-primary group-hover:text-white smooth-transition">Personal Objects</h3>
                  <span className="material-symbols-outlined text-white md:text-primary group-hover:text-white group-hover:translate-x-2 smooth-transition font-extralight">east</span>
                </div>
              </Link>

              {/* Grooming */}
              <Link className="group relative overflow-hidden bg-warm-accent-light h-[280px] lg:h-1/2 flex items-end p-10 smooth-transition premium-shadow hover:premium-shadow-hover rounded-2xl" to="/grooming">
                <img
                  className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-110 smooth-transition opacity-85 mix-blend-multiply"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBBQXCoR6KXkFmoN1Q_g1FxVhW1f3x2i2-H_jS2lNKclEa3Kbf3IPS6UJ797rMfprTjwqySByPntQ86tlHv0p78wvAI47HKngz45cuEmQoB9V5jTBnxYpFRQvmjO5SdHKjlo1Asn3VUs9u5GC5jhbMKI82gZg5sk7p7dC7RzL9hM2_i64P9bYLDDrLAVhWEWaTjy_2NTJ_pqBfU4U-AQmnR5z4JzuHiTmAbRnZR0yU80SLKvySTEqvffMkj_lOvhOg1jNCtoWsS2Hk"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/50 to-transparent opacity-100 md:opacity-0 group-hover:opacity-100 smooth-transition"></div>
                <div className="relative z-10 w-full flex justify-between items-end">
                  <h3 className="font-display text-2xl text-white md:text-primary group-hover:text-white smooth-transition">Body & Mind</h3>
                  <span className="material-symbols-outlined text-white md:text-primary group-hover:text-white group-hover:translate-x-2 smooth-transition font-extralight">east</span>
                </div>
              </Link>
            </div>
          </div>
        </section>

        {/* 'The Daily Carry' Editorial Split Section */}
        <section className="bg-surface py-section-gap overflow-hidden">
          <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop relative">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 lg:gap-32 items-center">
              <div className="lg:col-span-6 relative aspect-[4/5] rounded-3xl overflow-hidden premium-shadow group">
                <img
                  alt="The Daily Carry Setup"
                  className="w-full h-full object-cover scale-105 group-hover:scale-100 smooth-transition duration-[2s]"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDWirFPSegzNTA8fQLRmKV37lpGhiSke18svelJm7FUrRnIpy4IfI4PgYmKEFpjnUNKDQZibalzKsq8cALonb4FycrseCeu5DRH_NpUDUOmwa0hR4baMHkjBf6Bx5xhB1AZoCQ5r9DO9u9CNG43aT6Cu6JAdHPQU_wQoVSMtzmYXZvWRYl-YGen_n5wxautszDDUREK4MECocPHNKo6WDRwBC0_D3YoYgmtHja6h0V9AWm6Qgb3yRKnjYyTuFCZQzqAwiwd8lPG_5I"
                />
                <div className="absolute inset-0 bg-warm-accent/10 mix-blend-overlay"></div>
              </div>
              
              <div className="lg:col-span-6">
                <div className="max-w-md">
                  <span className="font-label-sm text-warm-accent-dark mb-10 block">THE JOURNAL — VOL. 01</span>
                  <h2 className="font-display text-[3rem] md:text-[4rem] text-primary leading-[1.1] mb-8 lg:-translate-x-12">
                    Finding Beauty In The <span className="italic font-light">Essential</span>.
                  </h2>
                  <p className="font-body text-body-lg text-on-surface-variant/80 mb-8 font-light italic">
                    "Simplicity is not the absence of clutter, that's a consequence of simplicity. Simplicity is somehow essentially describing the purpose and place of an object."
                  </p>
                  <p className="font-body text-body-md text-on-surface-variant mb-12">
                    We create tools for focused living. Our design philosophy centers around the idea that the objects you interact with every day should be as beautiful as they are functional.
                  </p>
                  <Link
                    className="group inline-flex items-center gap-4 text-primary font-label-sm tracking-[0.2em] hover:text-warm-accent smooth-transition"
                    to="/journal"
                  >
                    READ THE STORY
                    <span className="w-12 h-px bg-primary group-hover:w-16 group-hover:bg-warm-accent smooth-transition"></span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Essentials Grid */}
        <section className="bg-surface py-section-gap border-t border-primary/5">
          <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop fade-up">
            <div className="flex flex-col md:flex-row justify-between items-baseline mb-20 gap-6">
              <div>
                <span className="font-label-sm text-warm-accent-dark mb-4 block">CURATED EDIT</span>
                <h2 className="font-display text-[2.5rem] md:text-[3.5rem] text-primary tracking-tight">Our Daily <span className="italic font-light">Essentials</span>.</h2>
              </div>
              <Link
                className="group inline-flex items-center gap-4 text-on-surface-variant font-label-sm tracking-[0.2em] hover:text-primary smooth-transition"
                to="/travel"
              >
                VIEW FULL COLLECTION
                <span className="w-10 h-px bg-on-surface-variant/30 group-hover:w-14 group-hover:bg-primary smooth-transition"></span>
              </Link>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
              {[
                { 
                  id: "paradigm-backpack", 
                  name: "Analog Minimal", 
                  category: "Timepiece", 
                  price: "$145", 
                  img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAg_70r7qeMseKyzO5jEnrX1N-WzdzxzOaTJco1ctOQ_xQ5OgaLNemj-iXPKO3NJ0pfv4_HnqLnR24rLsgKblZKFUn9Och_FGoIOHxjcgWAFQD_w9yTAs_s_zIdfZmeMjGMVz2j-CBMxEWKqE9QH6bGKS-tmoX7IjbYYjV0KWgcL7mbniMxdJIjs7McUq6d_H2oYMWpwHY9Kx_AYxdt01jA0i-31FwepUkS4Tgx9wBgUxpOJlM5keKbQvt-vlY0WLcJlMKpEmplcME" 
                },
                { 
                  id: "canvas-backpack", 
                  name: "Canvas Systems", 
                  category: "Carry", 
                  price: "$210", 
                  img: "https://images.unsplash.com/photo-1547949007-53662881708f" 
                },
                { 
                  id: "brass-key-hook", 
                  name: "Titanium Hook", 
                  category: "Utility", 
                  price: "$35", 
                  img: "https://images.unsplash.com/photo-1628155930542-3c7a64e2c833" 
                },
                { 
                  id: "grid-journal", 
                  name: "Grid Journal", 
                  category: "Stationery", 
                  price: "$28", 
                  img: "https://images.unsplash.com/photo-1583947581924-860bda6a5a0e" 
                }
              ].map((product, idx) => (
                <Link 
                  key={product.id}
                  className={`group relative flex flex-col bg-surface-container-low p-8 rounded-3xl smooth-transition hover:bg-surface hover:premium-shadow-hover animate-fade-up`} 
                  style={{ animationDelay: `${(idx + 1) * 100}ms`, animationFillMode: 'forwards' }}
                  to={`/product/${product.id}`}
                >
                  <div className="aspect-[1/1] relative mb-10 overflow-hidden rounded-2xl bg-surface-container-lowest flex items-center justify-center">
                    <img
                      className="w-full h-full object-cover mix-blend-multiply group-hover:scale-110 smooth-transition"
                      src={product.img}
                      alt={product.name}
                    />
                  </div>
                  <div className="flex flex-col items-start w-full">
                    <span className="font-label-sm text-[10px] text-on-surface-variant mb-3 uppercase tracking-[0.2em]">{product.category}</span>
                    <div className="flex justify-between items-baseline w-full">
                      <h3 className="font-display text-lg text-primary">{product.name}</h3>
                      <span className="font-body text-sm text-on-surface-variant">{product.price}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
            
            <div className="mt-20 flex justify-center md:hidden">
              <Link
                className="group inline-flex items-center gap-4 text-on-surface-variant font-label-sm tracking-[0.2em] hover:text-primary smooth-transition"
                to="/travel"
              >
                VIEW FULL COLLECTION
                <span className="w-10 h-px bg-on-surface-variant/30 group-hover:w-14 group-hover:bg-primary smooth-transition"></span>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
