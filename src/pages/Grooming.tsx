import { Link } from "react-router-dom";
import { TopNavBar } from "../components/TopNavBar";
import { Footer } from "../components/Footer";
import { useCart } from "../contexts/CartContext";

export default function Grooming() {
  const { addItem } = useCart();

  const handleAddToCart = (product: {id: string, name: string, price: number, image: string, variant?: string}) => {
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
    <div className="bg-background text-on-background antialiased selection:bg-secondary selection:text-on-secondary min-h-screen flex flex-col">
      <TopNavBar />

      <main className="flex-grow">
        {/* Luxury Hero Section */}
        <section className="relative h-screen flex items-center justify-center overflow-hidden bg-primary px-margin-mobile md:px-margin-desktop py-section-gap">
          <div className="absolute inset-0 z-0">
            <img 
              alt="Premium grooming objects" 
              className="w-full h-full object-cover opacity-50 mix-blend-luminosity animate-scale-slow" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAzAE8p6YSM6I7t1IpS6tpcFGseN2Wa8Fyaae9UUDZDOFdTwagQdmekT7h0WgqTheVeDIdhoLkaHYxRP-deKTlDiVe3I4ZZpYMjBefYpZ8XmCXCz0BavMcbRjWPVL2Mnyfzk7Sbh9RfThKrB7De1v4yU3KC3c4GA3frabAy_9hWjJLOy4ls93cJVugP5I1KPIgSpZQ5nwvhVM0WeZWgP2m6j3uUzjPWhGa_66Nd8q-n4gxOVmnUrYwy2YpQJRvjdrQ7nEX9EY8V9Ko"
            />
            <div className="absolute inset-0 bg-gradient-to-at-bottom from-primary to-transparent opacity-80"></div>
          </div>
          
          <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
            <span className="font-label-sm text-warm-accent mb-6 block uppercase tracking-[0.4em] animate-fade-up">SERIES — 03</span>
            <h1 className="font-display text-[4rem] md:text-[7rem] text-white leading-[0.85] tracking-tight mb-10 animate-fade-up [animation-delay:200ms] [animation-fill-mode:forwards] opacity-0">
              The Art of <br/><span className="italic font-light">the Ritual</span>.
            </h1>
            <p className="font-body text-body-lg text-white/70 mb-12 max-w-xl mx-auto font-light leading-relaxed animate-fade-up [animation-delay:400ms] [animation-fill-mode:forwards] opacity-0">
              Elevate your daily routine with precision-engineered tools designed for the modern practitioner. Blending luxury with clinical excellence.
            </p>
            <button 
              onClick={() => document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' })}
              className="group relative px-12 py-5 bg-white text-primary rounded-full font-label-sm tracking-[0.2em] smooth-transition overflow-hidden animate-fade-up [animation-delay:600ms] [animation-fill-mode:forwards] opacity-0"
            >
              <div className="absolute inset-0 bg-warm-accent translate-y-full group-hover:translate-y-0 smooth-transition"></div>
              <span className="relative z-10">EXPLORE COLLECTION</span>
            </button>
          </div>

          <div className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-bounce opacity-30">
             <span className="material-symbols-outlined text-white font-extralight">expand_more</span>
          </div>
        </section>

        {/* The Daily Kit - Bento Layout */}
        <section id="collection" className="py-32 px-margin-mobile md:px-margin-desktop max-w-[1600px] mx-auto overflow-hidden">
          <div className="flex flex-col md:flex-row justify-between items-baseline mb-24 gap-8 px-2">
            <div className="max-w-xl">
              <span className="font-label-sm text-warm-accent-dark mb-4 block">THE CURATION</span>
              <h2 className="font-display text-[3rem] md:text-[4rem] text-primary leading-tight">The Daily <span className="italic font-light">Foundation</span>.</h2>
            </div>
            <p className="font-body text-on-surface-variant max-w-sm font-light leading-relaxed">
              Engineered objects for a meticulous morning. Crafted from aerospace alloys and organic botanical extracts.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
            {/* Large Feature Item */}
            <div className="md:col-span-8 group animate-fade-up">
              <div className="bg-surface-container rounded-[2.5rem] overflow-hidden premium-shadow group-hover:premium-shadow-hover smooth-transition">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img 
                    alt="Precision Razor" 
                    className="w-full h-full object-cover smooth-transition group-hover:scale-110" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCxmxXvpcADOBGHN5tJpBE9FMOeYidLnC8He8pxaF0LfIIhKSZQaBDRtyZH4oTjMGhsieI8t9FMOWTNiKbh8CUn0A6cq0F1ZfiGUaAls-eGeF5yLQxt4w8zDltl8nB885iOZkzKJac0OtJ2YjEFBsEhADkcUs-rGoyucyLKIEQdvHe3hLoJraAbkOrnDMM8fPa11-CNjkK3OE29WRu05yMkg3QuPz2lWUfRF3D1iOZt1LNPKlT3bx6Efg--1r-BMua26I7AQ_yAg3s"
                  />
                  <div className="absolute top-8 left-8 flex gap-3">
                    <span className="bg-white/90 backdrop-blur-md text-primary px-5 py-2 rounded-full font-label-sm text-[10px] uppercase tracking-[0.2em] shadow-sm">CORE PIECE</span>
                  </div>
                </div>
                <div className="p-10 md:p-14 flex flex-col md:flex-row justify-between items-end gap-8">
                  <div className="max-w-md">
                    <div className="flex items-center gap-4 mb-4">
                      <h3 className="font-display text-3xl md:text-4xl text-primary">The Precision Razor</h3>
                      <div className="h-px flex-1 bg-primary/10"></div>
                      <span className="font-body text-xl text-primary font-light">$125</span>
                    </div>
                    <p className="font-body text-on-surface-variant font-light mb-10 leading-relaxed">
                      Single-edge safety razor engineered for unparalleled weight distribution and a clinical glide.
                    </p>
                    <button 
                      onClick={() => handleAddToCart({ id: 'precision-razor', name: 'The Precision Razor', price: 125.00, image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCxmxXvpcADOBGHN5tJpBE9FMOeYidLnC8He8pxaF0LfIIhKSZQaBDRtyZH4oTjMGhsieI8t9FMOWTNiKbh8CUn0A6cq0F1ZfiGUaAls-eGeF5yLQxt4w8zDltl8nB885iOZkzKJac0OtJ2YjEFBsEhADkcUs-rGoyucyLKIEQdvHe3hLoJraAbkOrnDMM8fPa11-CNjkK3OE29WRu05yMkg3QuPz2lWUfRF3D1iOZt1LNPKlT3bx6Efg--1r-BMua26I7AQ_yAg3s', variant: 'Matte Obsidian' })}
                      className="group flex items-center gap-4 font-label-sm text-[11px] text-primary uppercase tracking-[0.3em] smooth-transition"
                    >
                      ADD TO CART
                      <span className="w-12 h-px bg-primary/20 group-hover:w-16 group-hover:bg-primary smooth-transition"></span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Vertical Stack Items */}
            <div className="md:col-span-4 flex flex-col gap-12">
              <div className="flex-1 group animate-fade-up [animation-delay:200ms]">
                <div className="bg-surface-container rounded-[2rem] overflow-hidden h-full flex flex-col premium-shadow group-hover:premium-shadow-hover smooth-transition">
                  <div className="relative aspect-square md:aspect-auto md:flex-1 overflow-hidden">
                    <img 
                      alt="Beard Oil" 
                      className="w-full h-full object-cover smooth-transition group-hover:scale-110" 
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuBtBeSDtpLBixr1F_0D826sfxZDfeWYU6A9KMgV49Ty53iaZ-5gTgYFsFDSqn_3_m6RLPy9dh-yqhN_ZZax07uF99FURvEnjxJpkw03P-crtD9v-v_zwgxYw2pI2H5mEzkNqgvAWOl6YV7kIEgybwvp7h-ap03bIldWfpfFLaFuLAkdNnvqgpm961kzpC2hoZD_uStQcLsoa2yZlt8U0O4sMsRB325BrgmGNbWXGgeExwm6fSuSV-wEF3BbzdnhRhQlF5T768FqpDQ"
                    />
                  </div>
                  <div className="p-10">
                    <div className="flex justify-between items-baseline mb-3">
                      <h3 className="font-display text-2xl text-primary leading-tight">Botanic Oil</h3>
                      <span className="font-body text-sm text-on-surface-variant font-medium">$45</span>
                    </div>
                    <p className="font-body text-on-surface-variant text-xs uppercase tracking-widest font-light mb-8">Nourishing Blend</p>
                    <button onClick={() => handleAddToCart({ id: 'beard-oil', name: 'Nourishing Beard Oil', price: 45.00, image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBtBeSDtpLBixr1F_0D826sfxZDfeWYU6A9KMgV49Ty53iaZ-5gTgYFsFDSqn_3_m6RLPy9dh-yqhN_ZZax07uF99FURvEnjxJpkw03P-crtD9v-v_zwgxYw2pI2H5mEzkNqgvAWOl6YV7kIEgybwvp7h-ap03bIldWfpfFLaFuLAkdNnvqgpm961kzpC2hoZD_uStQcLsoa2yZlt8U0O4sMsRB325BrgmGNbWXGgeExwm6fSuSV-wEF3BbzdnhRhQlF5T768FqpDQ', variant: 'Botanical Blend' })} className="font-label-sm text-[10px] text-primary uppercase tracking-[0.3em] hover:text-warm-accent-dark smooth-transition">ADD ITEM</button>
                  </div>
                </div>
              </div>

              <div className="flex-1 group animate-fade-up [animation-delay:400ms]">
                <div className="bg-surface-container rounded-[2rem] overflow-hidden h-full flex flex-col premium-shadow group-hover:premium-shadow-hover smooth-transition">
                  <div className="relative aspect-square md:aspect-auto md:flex-1 overflow-hidden">
                    <img 
                      alt="Shaving Brush" 
                      className="w-full h-full object-cover smooth-transition group-hover:scale-110 mix-blend-multiply" 
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuDc2T6EteAP3xF_BInid0qsdGVCZ643LFE7k9LibaJ3wkT877Q5UXJBFChNghB9vvEIFx7hbBbexSqvsLf1dr21t_sWg2dm6_KZvfkXG5TxQElCH_Iz7FuQpoHvAt3ccCp0vqiepe1ZekT1H_-vnFHuCFcCpa3qxhSqhzCfnDWEv_Dkx6wxqSUNfkybsGGL8bbLCkfahOIH7dDJMtl93aQcQivCpD1TpR06Z3s8N-CbjXthpb-nSb270rpSkcbEMhZnax6pQwA6_1k"
                    />
                  </div>
                  <div className="p-10">
                    <div className="flex justify-between items-baseline mb-3">
                      <h3 className="font-display text-2xl text-primary leading-tight">Vachetta Brush</h3>
                      <span className="font-body text-sm text-on-surface-variant font-medium">$85</span>
                    </div>
                    <p className="font-body text-on-surface-variant text-xs uppercase tracking-widest font-light mb-8">Walnut & Badger</p>
                    <button onClick={() => handleAddToCart({ id: 'badger-brush', name: 'Silvertip Badger Brush', price: 85.00, image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDc2T6EteAP3xF_BInid0qsdGVCZ643LFE7k9LibaJ3wkT877Q5UXJBFChNghB9vvEIFx7hbBbexSqvsLf1dr21t_sWg2dm6_KZvfkXG5TxQElCH_Iz7FuQpoHvAt3ccCp0vqiepe1ZekT1H_-vnFHuCFcCpa3qxhSqhzCfnDWEv_Dkx6wxqSUNfkybsGGL8bbLCkfahOIH7dDJMtl93aQcQivCpD1TpR06Z3s8N-CbjXthpb-nSb270rpSkcbEMhZnax6pQwA6_1k', variant: 'Walnut Handle' })} className="font-label-sm text-[10px] text-primary uppercase tracking-[0.3em] hover:text-warm-accent-dark smooth-transition">ADD ITEM</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Editorial Guide */}
        <section className="py-40 bg-surface border-y border-primary/5">
          <div className="max-w-[1200px] mx-auto px-margin-mobile md:px-margin-desktop">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-24 items-center">
              <div className="animate-fade-up">
                <span className="font-label-sm text-warm-accent-dark mb-6 block uppercase tracking-[0.3em]">INSIGHT — 04</span>
                <h2 className="font-display text-[3.5rem] md:text-[4.5rem] text-primary leading-[0.9] mb-10 tracking-tight">Mastering the <span className="italic font-light">Ritual</span>.</h2>
                <p className="font-body text-body-lg text-on-surface-variant font-light leading-relaxed mb-12">
                  True grooming is an act of composure. It is the quiet discipline before the day begins, a ritual that rewards precision. We explore the techniques that elevate routine into mastery.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 mb-12">
                   <div className="group">
                      <div className="w-12 h-[1px] bg-primary mb-6 group-hover:w-16 smooth-transition"></div>
                      <h4 className="font-display text-xl text-primary mb-4">Thermic Prep</h4>
                      <p className="font-body text-sm text-on-surface-variant font-light leading-relaxed">The science of thermal expansion for follicle softening.</p>
                   </div>
                   <div className="group">
                      <div className="w-12 h-[1px] bg-primary mb-6 group-hover:w-16 smooth-transition"></div>
                      <h4 className="font-display text-xl text-primary mb-4">Geometric Flow</h4>
                      <p className="font-body text-sm text-on-surface-variant font-light leading-relaxed">Finding the perfect 30-degree sweet spot for maximum results.</p>
                   </div>
                </div>
                <Link to="/journal" className="group inline-flex items-center gap-6 font-label-sm text-[11px] text-primary tracking-[0.3em] uppercase">
                  VIEW FULL GUIDE
                  <span className="w-10 h-px bg-primary/20 group-hover:w-16 group-hover:bg-primary smooth-transition"></span>
                </Link>
              </div>
              
              <div className="relative animate-fade-up [animation-delay:300ms]">
                <div className="aspect-[4/5] rounded-[3rem] overflow-hidden premium-shadow">
                  <img 
                    alt="Texture detail" 
                    className="w-full h-full object-cover smooth-transition hover:scale-110" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBcApahNxEAZiKOsFvmqGLVU2nDpIHa9A0UD9PS5Vk4v6MvZ811XwuSzE8Ed6iToHcHCwGqsTjDDNND0NHqjvwUzjZ88Je66wB26TTbRdu5yNItyJ9CJL-CjfdVKVnk5LlI9Jou2Rq8Ru0uScOcKyZgAFL8ezUJKtIrJEl876CJfmD6SmyTdqFrvR-27mCzGmdcZgdZNtbnpzqbzKJAv0X3JRC7cciZZgk6WM6FElcGB75h8b4tisyjuF-SEklc6_Z5qpS14o0HhWM"
                  />
                </div>
                {/* Asymmetric floating card */}
                <div className="absolute -bottom-10 -left-10 md:-left-20 bg-white p-10 md:p-12 rounded-[2rem] premium-shadow max-w-xs z-10">
                   <span className="font-label-sm text-warm-accent-dark block mb-4 uppercase tracking-widest text-[10px]">ACTIVE ELEMENT</span>
                   <h5 className="font-display text-2xl text-primary mb-4">B3 Niacinamide</h5>
                   <p className="font-body text-sm text-on-surface-variant font-light leading-relaxed italic">
                     "Strengthens the cutaneous lipid barrier, ensuring recovery and resilience post-ritual."
                   </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
