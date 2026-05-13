import { TopNavBar } from "../components/TopNavBar";
import { Footer } from "../components/Footer";

export default function Support() {
  return (
    <div className="bg-surface text-primary antialiased min-h-screen">
      <TopNavBar />

      <main>
        {/* Editorial Header */}
        <header className="pt-40 pb-32 px-margin-mobile md:px-margin-desktop max-w-[1400px] mx-auto text-center animate-fade-up">
          <span className="font-label-sm text-warm-accent-dark mb-8 block uppercase tracking-[0.4em]">ASSISTANCE</span>
          <h1 className="font-display text-[4rem] md:text-[6rem] text-primary leading-[0.9] tracking-tight mb-12">
            How can we <span className="italic font-light">guide</span> you?
          </h1>
          <div className="max-w-2xl mx-auto relative group">
            <span className="material-symbols-outlined absolute left-8 top-1/2 -translate-y-1/2 text-on-surface-variant/40 group-focus-within:text-warm-accent-dark smooth-transition">
              search
            </span>
            <input
              className="w-full bg-white border border-primary/5 rounded-full py-6 pl-16 pr-8 font-body text-primary focus:outline-none focus:ring-1 focus:ring-warm-accent/30 premium-shadow smooth-transition placeholder:text-on-surface-variant/20"
              placeholder="SEARCH THE REPOSITORY..."
              type="text"
            />
          </div>
        </header>

        {/* Structured Category Grid */}
        <section className="pb-40 px-margin-mobile md:px-margin-desktop max-w-[1600px] mx-auto animate-fade-up [animation-delay:200ms] [animation-fill-mode:forwards] opacity-0">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {[
              { id: "shipping", icon: "local_shipping", title: "Logistics", desc: "Tracking, intervals, and global distribution." },
              { id: "care", icon: "diamond", title: "Maintenance", desc: "Preservation guides and material integrity." },
              { id: "returns", icon: "sync", title: "Exchange", desc: "Returns, warranties, and our guarantee." },
              { id: "sustainability", icon: "eco", title: "Provenance", desc: "Ethical sourcing and ecological footprint." }
            ].map((cat) => (
              <a
                key={cat.id}
                href={`#${cat.id}`}
                className="group bg-white rounded-[2.5rem] p-12 premium-shadow hover:premium-shadow-hover smooth-transition flex flex-col items-center text-center border border-primary/5"
              >
                <div className="w-20 h-20 rounded-full bg-surface-container flex items-center justify-center mb-8 smooth-transition group-hover:scale-110 group-hover:bg-warm-accent-dark group-hover:text-white">
                  <span className="material-symbols-outlined text-primary group-hover:text-inherit text-3xl font-extralight">
                    {cat.icon}
                  </span>
                </div>
                <h3 className="font-display text-2xl text-primary mb-4">
                  {cat.title}
                </h3>
                <p className="font-body text-on-surface-variant font-light leading-relaxed">
                  {cat.desc}
                </p>
              </a>
            ))}
          </div>
        </section>

        {/* Detailed Knowledge Repository */}
        <section className="py-40 bg-surface-container-low px-margin-mobile md:px-margin-desktop border-y border-primary/5">
          <div className="max-w-4xl mx-auto">
            {/* Category Section */}
            <div className="mb-32 animate-fade-up" id="shipping">
              <div className="flex items-center gap-6 mb-16 px-4">
                 <span className="w-12 h-px bg-warm-accent"></span>
                 <h2 className="font-display text-4xl text-primary tracking-tight">Logistics & Delivery</h2>
              </div>
              <div className="space-y-8">
                <details className="group bg-white rounded-[2rem] premium-shadow border border-primary/5 [&_summary::-webkit-details-marker]:hidden overflow-hidden">
                  <summary className="flex cursor-pointer items-center justify-between gap-6 p-10 font-display text-2xl text-primary hover:bg-surface-container-low/30 smooth-transition">
                    What is the fulfillment cadence?
                    <span className="material-symbols-outlined transition-transform duration-500 group-open:-rotate-180 font-extralight">
                      expand_more
                    </span>
                  </summary>
                  <div className="px-10 pb-10 font-body text-on-surface-variant font-light leading-relaxed text-lg border-t border-primary/5 pt-10">
                    Standard distribution cycles typically spans 3-5 business days within the domestic territory. Priority channels are available at selection. International transit intervals are subject to destination, ranging from 7-14 cycles.
                  </div>
                </details>

                <details className="group bg-white rounded-[2rem] premium-shadow border border-primary/5 [&_summary::-webkit-details-marker]:hidden overflow-hidden">
                  <summary className="flex cursor-pointer items-center justify-between gap-6 p-10 font-display text-2xl text-primary hover:bg-surface-container-low/30 smooth-transition">
                    Are global dispatches supported?
                    <span className="material-symbols-outlined transition-transform duration-500 group-open:-rotate-180 font-extralight">
                      expand_more
                    </span>
                  </summary>
                  <div className="px-10 pb-10 font-body text-on-surface-variant font-light leading-relaxed text-lg border-t border-primary/5 pt-10">
                    LUMEN dispatches to over 50 sovereign territories globally. Note that international acquisitions may incur local import duties, which remain the responsibility of the recipient. Check your region at summary.
                  </div>
                </details>
              </div>
            </div>

            {/* Category Section */}
            <div className="animate-fade-up" id="returns">
              <div className="flex items-center gap-6 mb-16 px-4">
                 <span className="w-12 h-px bg-warm-accent"></span>
                 <h2 className="font-display text-4xl text-primary tracking-tight">Exchange Sovereignty</h2>
              </div>
              <div className="space-y-8">
                <details className="group bg-white rounded-[2rem] premium-shadow border border-primary/5 [&_summary::-webkit-details-marker]:hidden overflow-hidden">
                  <summary className="flex cursor-pointer items-center justify-between gap-6 p-10 font-display text-2xl text-primary hover:bg-surface-container-low/30 smooth-transition">
                    What is the return ideology?
                    <span className="material-symbols-outlined transition-transform duration-500 group-open:-rotate-180 font-extralight">
                      expand_more
                    </span>
                  </summary>
                  <div className="px-10 pb-10 font-body text-on-surface-variant font-light leading-relaxed text-lg border-t border-primary/5 pt-10">
                    We honor a 30-day window for items in their original, pristine state. Initiate via our concierge portal for a priority shipping manifesto. Restocking protocols may apply to high-limited releases.
                  </div>
                </details>
              </div>
            </div>
          </div>
        </section>

        {/* Personalized Concierge CTA */}
        <section className="py-40 px-margin-mobile md:px-margin-desktop text-center">
          <div className="max-w-3xl mx-auto">
            <span className="font-label-sm text-warm-accent-dark mb-8 block uppercase tracking-[0.4em]">CONNECTED CARE</span>
            <h2 className="font-display text-[4rem] text-primary mb-10 tracking-tight leading-[0.9]">
              Still seeking <span className="italic font-light">clarity</span>?
            </h2>
            <p className="font-body text-on-surface-variant mb-16 font-light leading-relaxed text-xl">
              Our dedicated concierge team is available for bespoke inquiries and technical guidance.
            </p>
            <a
              className="group relative inline-flex items-center gap-8 bg-primary text-white font-label-sm text-[11px] uppercase tracking-[0.4em] px-16 py-6 rounded-full smooth-transition hover:bg-warm-accent-dark overflow-hidden"
              href="#"
            >
              <span className="relative z-10">CONTACT CONCIERGE</span>
              <span className="material-symbols-outlined relative z-10 text-sm font-extralight group-hover:translate-x-2 smooth-transition">north_east</span>
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
