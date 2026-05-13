import { TopNavBar } from "../components/TopNavBar";
import { Footer } from "../components/Footer";
import { Link } from "react-router-dom";

export default function Journal() {
  return (
    <div className="bg-background text-on-background font-body-md antialiased selection:bg-secondary selection:text-on-secondary min-h-screen">
      <TopNavBar />

      <main>
        {/* Header Section */}
        <header className="pt-32 pb-24 px-margin-mobile md:px-margin-desktop max-w-[1400px] mx-auto text-center fade-up">
          <span className="font-label-sm text-warm-accent-dark mb-6 block uppercase tracking-[0.4em]">DISPATCHES</span>
          <h1 className="font-display text-[4rem] md:text-[6rem] text-primary leading-[0.9] tracking-tight mb-8">
            The <span className="italic font-light">Journal</span>.
          </h1>
          <p className="font-body text-body-lg text-on-surface-variant max-w-2xl mx-auto font-light leading-relaxed">
            Curated narratives on travel, design, and the discipline of living intentionally. A quiet repository for the modern seeker.
          </p>
        </header>

        {/* Featured Hero Article */}
        <section className="px-margin-mobile md:px-margin-desktop max-w-[1600px] mx-auto mb-32 fade-up [animation-delay:200ms] [animation-fill-mode:forwards] opacity-0">
          <Link to="/story" className="group relative rounded-[3rem] overflow-hidden bg-surface-container premium-shadow hover:premium-shadow-hover smooth-transition block">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
              <div className="lg:col-span-8 h-[500px] lg:h-[700px] relative overflow-hidden">
                <img
                  alt="Featured article"
                  className="w-full h-full object-cover smooth-transition group-hover:scale-105"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBGH0udgDasBixvjBerh-99-o1fMFWFtMWGR0RGFVIA_YMYh89lTjUZgQuwt2mlGYjCA5t71GKQBqC2KghBV5zfY1U9kdwLo9onaiCPvBWcckTatr0RNMB6Bnfkt-d8Tkvn_SZ0BXj-2hxlQYAlEUKLYeD_cvXn-NFF7AuaQ_NijYh_k9rSC_c3rjbVQntMFJqeta6GtXWxnOv2YRqCSlilFgbMSt46aJZ6TjcZJ498s8R9RC9GobLXLS89yvhg7d2eeu-0Y1DfJOw"
                />
              </div>
              <div className="lg:col-span-4 flex flex-col justify-center p-12 lg:p-20 bg-white">
                <div className="mb-10 flex items-center gap-6">
                  <span className="font-label-sm text-[10px] text-warm-accent-dark uppercase tracking-[0.3em] font-medium border border-warm-accent/20 px-4 py-2 rounded-full">
                    ARCHITECTURE
                  </span>
                  <span className="font-body text-xs text-on-surface-variant opacity-60 tracking-widest flex items-center gap-2 uppercase">
                    <span className="material-symbols-outlined text-[14px]">timer</span> 8 MIN READ
                  </span>
                </div>
                <h2 className="font-display text-4xl lg:text-5xl text-primary mb-8 leading-[1.1] tracking-tight">
                  The Architecture of <span className="italic font-light">Stillness</span>
                </h2>
                <p className="font-body text-on-surface-variant mb-12 font-light leading-relaxed text-lg">
                  Exploring the profound impact of minimalist spaces on mental clarity. How reductive design in coastal retreats encourages a slower cadence of life.
                </p>
                <div className="mt-auto">
                  <span className="group inline-flex items-center gap-6 font-label-sm text-[11px] text-primary uppercase tracking-[0.3em] smooth-transition">
                    READ TRANSCRIPT
                    <span className="w-12 h-px bg-primary/20 group-hover:w-16 group-hover:bg-primary smooth-transition"></span>
                  </span>
                </div>
              </div>
            </div>
          </Link>
        </section>

        {/* Article Grid */}
        <section className="px-margin-mobile md:px-margin-desktop max-w-[1600px] mx-auto mb-40">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-24">
            {[
              {
                cat: "TRAVEL",
                time: "5 MIN",
                title: "Finding Quiet in the Nordics",
                desc: "A journey through remote cabins and the philosophy of 'friluftsliv'—embracing the outdoors as a necessity.",
                img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDWi04AFL83OBWVVv6oDVbR7qa4L8_zkhNm_kJFShIP8FyUictkYLi2e8kWb_ddbkRLU7KyCKddNjZreXVfZGq2e6bNyMfsUd-_Q0b4WdHCqENevsXWOVifogRUd0gdw6gdW5vvyWU3o8D6U6mJAgK88e-kB-TNjs8oedksDrXfssH3grJeqQ_DEtbs4pfDjkSK-YGAIBUb0IGMmmH9fh30qYdXFX3IRXzw929BDGzYjLN4jE8-7hzlwk9NA1bMB2_owEFOdt9uUE4"
              },
              {
                cat: "OBJECTS",
                time: "4 MIN",
                title: "Tactile Craftsmanship",
                desc: "Examining the resurgence of analogue tools and why the physical weight of an object matters in a digital era.",
                img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCd1b6SXsRq5RZ61IOxKHoqw02ctC9ZwP01F94fvYNGG15H8cBVWv6ufFrJzuSaOC1WxmRc3pHzx9zzVZ650diE_kAtJIsK35t4EROYz038TBz7iBii1VWZ4sfHwKoD2jQAIflIDg3oIzC6Vb1Ac2RPeZ8MdXE0x6Ume62S-FDJkSRa0UtaAqxjW2oMonUQDJUpNvOWRHt4KDaK-nD6-1IhnyQI_YXegFgn17im4Un4ZN5fP8oKWRuVmgVc-zlZhvozgIIXi18dRa8"
              },
              {
                cat: "WELLNESS",
                time: "6 MIN",
                title: "The Morning Anchor",
                desc: "How establishing a deliberate morning routine sets the tone for deep work and creative fulfillment.",
                img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCf1j4BwD1LEKU0c9b9S2NEpJHVg0NTQzR7LiOhWnbK07QdMzTLQ8Rzm-Et3ckppujgIkdDOO7JseKOE4tYmAFrfx4bP48apPgbe4XMZbBY1bYl0SRjb-ye5DMwIizth6LF16MB3apFOh1ve7ODcixlp2NEy8mkImbb3OB8c5xICxgce3EyUNzaTq_TfOqvmnbc6mUbsa20URNr1GRqWYJT6lVg-zwEjdXjbUOvvyZK0b99OqaS3oCw1L8arYH1V2Y4iIxYZDkVhwE"
              }
            ].map((article, idx) => (
              <article 
                key={idx}
                style={{ animationDelay: `${(idx + 3) * 100}ms`, animationFillMode: 'forwards' }}
                className="group animate-fade-up opacity-0 flex flex-col h-full cursor-pointer"
              >
                <div className="aspect-[3/4] overflow-hidden relative rounded-[2rem] bg-surface-container premium-shadow group-hover:premium-shadow-hover smooth-transition mb-10">
                  <img
                    alt={article.title}
                    className="w-full h-full object-cover smooth-transition group-hover:scale-110"
                    src={article.img}
                  />
                  <div className="absolute top-8 right-8 mix-blend-difference">
                     <span className="material-symbols-outlined text-white/50 text-[20px] font-extralight group-hover:rotate-45 smooth-transition">north_east</span>
                  </div>
                </div>
                <div className="flex-1 flex flex-col px-2">
                  <div className="mb-6 flex items-center justify-between">
                    <span className="font-label-sm text-[10px] text-warm-accent-dark uppercase tracking-[0.3em] font-medium">
                      {article.cat}
                    </span>
                    <span className="font-body text-[10px] text-on-surface-variant tracking-widest uppercase opacity-40">
                      {article.time} READ
                    </span>
                  </div>
                  <h3 className="font-display text-3xl text-primary mb-6 leading-tight group-hover:text-warm-accent-dark smooth-transition">
                    {article.title}
                  </h3>
                  <p className="font-body text-on-surface-variant font-light leading-relaxed line-clamp-3">
                    {article.desc}
                  </p>
                </div>
              </article>
            ))}
          </div>
          
          <div className="mt-32 text-center animate-fade-up [animation-delay:800ms] [animation-fill-mode:forwards] opacity-0 px-6">
            <button className="relative group px-16 py-6 border border-primary/10 rounded-full font-label-sm text-[11px] tracking-[0.3em] text-primary smooth-transition overflow-hidden">
               <div className="absolute inset-0 bg-primary translate-y-full group-hover:translate-y-0 smooth-transition"></div>
               <span className="relative z-10 group-hover:text-white smooth-transition">BROWSE ALL STORIES</span>
            </button>
          </div>
        </section>

        {/* Newsletter Section */}
        <section className="bg-surface-container-low py-40 px-margin-mobile md:px-margin-desktop border-t border-primary/5">
          <div className="max-w-[1000px] mx-auto text-center">
            <span className="font-label-sm text-warm-accent-dark mb-8 block uppercase tracking-[0.4em]">COMMUNICATION</span>
            <h2 className="font-display text-[4rem] md:text-[5.5rem] text-primary mb-10 tracking-tight leading-[0.9]">
              The LUMEN <span className="italic font-light">Letter</span>.
            </h2>
            <p className="font-body text-body-lg text-on-surface-variant mb-16 max-w-2xl mx-auto font-light leading-relaxed">
              A considered dispatch delivered to your inbox every Sunday. Field notes on precision, travel, and intentionality. No noise, just essentials.
            </p>
            <form 
              className="flex flex-col sm:flex-row gap-6 max-w-lg mx-auto"
              onSubmit={(e) => { e.preventDefault(); }}
            >
              <input
                className="flex-1 bg-white border-none rounded-full px-10 py-5 font-body-md text-primary placeholder:text-on-surface-variant/30 transition-all focus:ring-2 focus:ring-warm-accent/20 premium-shadow"
                placeholder="YOUR EMAIL ADRESS"
                type="email"
                required
              />
              <button
                className="font-label-sm text-[11px] bg-primary text-white px-12 py-5 rounded-full hover:bg-warm-accent-dark smooth-transition tracking-[0.3em] shadow-lg"
                type="submit"
              >
                JOIN
              </button>
            </form>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
