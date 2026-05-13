import { useState } from "react";
import { TopNavBar } from "../components/TopNavBar";
import { Footer } from "../components/Footer";
import { useCart } from "../contexts/CartContext";

export default function Product() {
  const { addItem } = useCart();
  const [openAccordions, setOpenAccordions] = useState<Record<string, boolean>>({});

  const toggleAccordion = (id: string) => {
    setOpenAccordions(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const handleAddToCart = () => {
    addItem({
      id: "paradigm-backpack",
      name: "The Paradigm Backpack",
      variant: "Obsidian Black",
      price: 245.00,
      quantity: 1,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCYbKQcmBn9Z8qCTTLGZoUA0Rk8PViOTGTm6nMd3h2JodS16q8AuvzCFp7e1ay0nfLzY-SfJh-LKL168EMSuqQP74Kdn7kNK5TihXhXOhucaWNcsP2MHSZnd8Mi3uNCiuA-dRuxE27aPM9qInjAfYbIU_i9hxAaJs0zSf8VRbFS2UId2I1u9tP50iq-smUDmbAavzfLSU3-en_9knM5i35CDuM-wLjmiqQFvsDXvJ9dh8weEptcvOPZ5Iq3pUpR-dNFy8z-RIlNjyY",
      url: "/product/paradigm-backpack"
    });
  };

  return (
    <>
      <TopNavBar />
      <main className="max-w-[1600px] mx-auto w-full px-margin-mobile md:px-margin-desktop py-12 md:py-24">
        {/* Editorial Product Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 xl:gap-24">
          {/* Left: Immersive Vertical Gallery */}
          <div className="lg:col-span-7 flex flex-col gap-10">
            <div className="aspect-[4/5] w-full overflow-hidden rounded-3xl bg-surface premium-shadow-hover smooth-transition group">
              <img
                alt="Backpack lifestyle shot"
                className="w-full h-full object-cover group-hover:scale-105 smooth-transition duration-[2s]"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDrFU4813GsCi9yPBFWqoNCf-YmXYNys4DSMlZPHWJ2M5zNJb9Ib42kbGzdjIfShsF5ky7kj-vXKyjK9nkR3kf9xBLtx6jbD_wiOyhnKxvg7jv8pfGm6NsfkuUU36qsLWkEFu9sCohYL8BBs6g62sUjaLuj9AUPCSGdNoiDwnafYB_-EwtqmgqQiyAfC2HE8AHHQirXb5Ket6D9eEcoYMv-WvJRWZ39j94XaBsZ25ZBDg2MNmNqx6I-c3cOqmHrO4UVDCVxuTcXFr4"
              />
            </div>
            
            {/* Split View Content */}
            <div className="grid grid-cols-2 gap-10">
              <div className="aspect-[1/1] overflow-hidden rounded-3xl premium-shadow group">
                <img
                  alt="Backpack detail shot"
                  className="w-full h-full object-cover group-hover:scale-110 smooth-transition"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCYbKQcmBn9Z8qCTTLGZoUA0Rk8PViOTGTm6nMd3h2JodS16q8AuvzCFp7e1ay0nfLzY-SfJh-LKL168EMSuqQP74Kdn7kNK5TihXhXOhucaWNcsP2MHSZnd8Mi3uNCiuA-dRuxE27aPM9qInjAfYbIU_i9hxAaJs0zSf8VRbFS2UId2I1u9tP50iq-smUDmbAavzfLSU3-en_9knM5i35CDuM-wLjmiqQFvsDXvJ9dh8weEptcvOPZ5Iq3pUpR-dNFy8z-RIlNjyY"
                />
              </div>
              <div className="aspect-[1/1] overflow-hidden rounded-3xl premium-shadow group">
                <img
                  alt="Backpack in use"
                  className="w-full h-full object-cover group-hover:scale-110 smooth-transition"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDfugDmkcKCtRjx9wYqkB041mDmBB5RiXTnBm7j6U_x9XdSlGs-TLzx-AWlo7rJ9oQjV6MOtPIsvq0qg4kgKcB4bIuwLwX4ybsMG4-bVCqZfLVojowSIWmFXwN6GQSaKshjKqTOq_AnYE403SUIJUmBnC0aiXbxVHCt00oVnw5TPychZGQ3NjMAQDqGxkFVf4DABN4nU7pm0X_R_1Ejlnnt2QHgOT4CBVdN8zRibt79QUoVi2uHq1AEs-oNmLCm61wV2aIEAbOf-yw"
                />
              </div>
            </div>

            <div className="aspect-[4/5] w-full overflow-hidden rounded-3xl bg-surface premium-shadow">
              <img
                alt="Backpack interior"
                className="w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDDbiDxnFcE2EDLywWiM9GYyIPie6B5tJbViZXRz1igseyc2dxTfMRSPT60Ng2YY2rCNVdJ6tZtWJiV8Bj1gJGepJ_v8yicbXI5tqCqAXg_LmY4y0T9LTZQaEVZz4RFENMUANLPQJO7mAtPFyxSSkFytIbeX_M9z6vrkInrlxq3hlPDI6H9ab_skcZj2tcbpJdh2VAIPnAPJKNdOtXNl9oxkHApjdyaCbd6YgNnpJUyi18zK-j0ChxGT8gf_4lyllQBGbZcbPJmSTI"
              />
            </div>
          </div>

          {/* Right: Sticky Product Info */}
          <div className="lg:col-span-5 relative">
            <div className="lg:sticky lg:top-[120px]">
              <div className="max-w-md animate-fade-up">
                <div className="mb-10 flex items-center justify-between">
                  <span className="font-label-sm text-[12px] tracking-[0.3em] text-on-surface-variant uppercase">
                    UTILITY SERIES — 001
                  </span>
                  <div className="flex items-center gap-1 text-primary">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className="material-symbols-outlined text-[14px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                    ))}
                    <span className="font-label-sm text-[11px] text-on-surface-variant ml-2 tracking-widest">(128)</span>
                  </div>
                </div>
                
                <h1 className="font-display text-[3.5rem] md:text-[4.5rem] text-primary mb-6 leading-[0.95] tracking-tight">
                  The <span className="italic font-light">Paradigm</span> Backpack
                </h1>
                
                <div className="font-body text-2xl text-on-surface mb-12 flex items-baseline gap-4">
                  $245.00
                  <span className="text-body-sm text-on-surface-variant font-light">Inc. taxes & shipping</span>
                </div>
                
                <p className="font-body text-body-md text-on-surface-variant mb-12 leading-relaxed font-light">
                  Engineered for the modern commute and the weekend escape. The
                  Paradigm blends minimalist aesthetics with uncompromising utility.
                  Crafted from weather-proof recycled nylon, it features intelligent
                  organization to keep your essentials protected and accessible.
                </p>
                
                {/* Color Selection */}
                <div className="mb-12">
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="font-label-sm text-[11px] text-on-surface uppercase tracking-[0.2em]">
                      SHADE: OBSIDIAN
                    </h3>
                  </div>
                  <div className="flex gap-5">
                    <button
                      aria-label="Obsidian Black"
                      className="w-12 h-12 rounded-full bg-primary ring-2 ring-primary ring-offset-4 flex items-center justify-center smooth-transition cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-white text-[18px]">check</span>
                    </button>
                    <button
                      aria-label="Olive Drab"
                      className="w-12 h-12 rounded-full bg-[#52452e] hover:scale-105 smooth-transition cursor-pointer"
                    ></button>
                    <button
                      aria-label="Lunar Grey"
                      className="w-12 h-12 rounded-full bg-[#c0c6db] hover:scale-105 smooth-transition cursor-pointer"
                    ></button>
                  </div>
                </div>
                
                {/* Add to Cart */}
                <div className="mb-16">
                  <button 
                    onClick={handleAddToCart} 
                    className="group relative w-full bg-primary text-white py-6 rounded-full overflow-hidden smooth-transition hover:premium-shadow-hover"
                  >
                    <div className="absolute inset-0 bg-warm-accent translate-y-full group-hover:translate-y-0 smooth-transition"></div>
                    <div className="relative z-10 flex items-center justify-center gap-4 font-label-sm tracking-[0.25em]">
                      <span>ADD TO COLLECTION</span>
                      <span className="material-symbols-outlined text-[20px] group-hover:translate-x-2 smooth-transition">east</span>
                    </div>
                  </button>
                  <div className="mt-8 flex items-center justify-center gap-6">
                    <p className="font-label-sm text-[10px] text-on-surface-variant tracking-widest flex items-center gap-2">
                      <span className="material-symbols-outlined text-[16px]">local_shipping</span>
                      COMPLIMENTARY SHIPPING
                    </p>
                    <span className="w-1 h-1 rounded-full bg-primary/10"></span>
                    <p className="font-label-sm text-[10px] text-on-surface-variant tracking-widest flex items-center gap-2">
                       <span className="material-symbols-outlined text-[16px]">verified_user</span>
                      LIFETIME WARRANTY
                    </p>
                  </div>
                </div>
                
                {/* Features Accordion */}
                <div className="border-t border-primary/5 divide-y divide-primary/5 mb-16">
                  {[
                    { id: 'details', title: 'Product Details', content: 'Ergonomically designed shoulder straps and a breathable back panel ensure comfort during extended wear. The luggage passthrough integrates seamlessly with roller bags for effortless transit.' },
                    { id: 'materials', title: 'Quality & Materials', content: 'Constructed from proprietary 1680D ballistic nylon with a DWR water-resistant coating. Features YKK AquaGuard® zippers and aerospace-grade aluminum hardware.' },
                    { id: 'shipping', title: 'Shipping & Returns', content: 'Complimentary worldwide shipping. Returns accepted within 30 days of delivery in original condition.' }
                  ].map((item) => (
                    <div key={item.id} className="py-6">
                      <button 
                        onClick={() => toggleAccordion(item.id)}
                        className="flex items-center justify-between w-full text-left group cursor-pointer"
                      >
                        <span className="font-label-sm text-[12px] tracking-[0.1em] text-primary uppercase">{item.title}</span>
                        <span className={`material-symbols-outlined text-primary/40 group-hover:text-primary smooth-transition ${openAccordions[item.id] ? 'rotate-45' : ''}`}>add</span>
                      </button>
                      {openAccordions[item.id] && (
                        <div className="pt-6 font-body text-body-md text-on-surface-variant leading-relaxed animate-fade-up">
                          {item.content}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
                
                {/* Testimonial */}
                <div className="bg-surface p-10 rounded-[2rem] premium-shadow-hover smooth-transition">
                  <p className="font-body text-body-md text-primary italic mb-8 leading-relaxed font-light">
                    "The perfect balance of form and function. I take it everywhere from client meetings to weekend hikes. The build quality is exceptional."
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="font-label-sm text-[10px] uppercase tracking-widest text-primary">— Marcus T., Explorer</span>
                    <div className="flex gap-1 text-warm-accent">
                       {[...Array(5)].map((_, i) => (
                        <span key={i} className="material-symbols-outlined text-[12px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                       ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
