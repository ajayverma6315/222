import { Link } from "react-router-dom";
import { TopNavBar } from "../components/TopNavBar";
import { Footer } from "../components/Footer";

export default function OrderConfirmation() {
  return (
    <div className="bg-surface text-primary antialiased selection:bg-warm-accent/30 min-h-screen flex flex-col">
      <TopNavBar />
      
      <main className="flex-grow w-full max-w-[1400px] mx-auto px-margin-mobile md:px-margin-desktop pt-40 pb-40">
        {/* Confirmation Header */}
        <header className="text-center max-w-2xl mx-auto mb-32 animate-fade-up">
          <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-warm-accent/10 mb-12 premium-shadow-sm border border-warm-accent/20">
            <span className="material-symbols-outlined text-warm-accent-dark font-extralight" style={{ fontSize: "40px" }}>verified</span>
          </div>
          <span className="font-label-sm text-warm-accent-dark mb-6 block uppercase tracking-[0.4em]">AUTHENTICATED ACQUISITION</span>
          <h1 className="font-display text-[4rem] md:text-[6rem] leading-none tracking-tight mb-8">Registered <span className="italic font-light">Succesfully</span>.</h1>
          <p className="font-body text-xl text-on-surface-variant font-light mb-12">Your order has been manifested. A meticulous summary has been dispatched to your digital correspondence.</p>
          <p className="font-label-sm text-[11px] text-primary/40 tracking-[0.3em] uppercase">MANIFEST NO. <span className="text-warm-accent-dark ml-4">#LMN-89234</span></p>
        </header>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-24 mb-32 animate-fade-up [animation-delay:200ms] [animation-fill-mode:forwards] opacity-0">
          {/* Left Column: Progress & Order Details */}
          <div className="lg:col-span-7 space-y-12">
            {/* Minimal Fulfillment Status */}
            <section className="bg-white rounded-[3rem] p-12 premium-shadow border border-primary/5">
              <h2 className="font-display text-3xl mb-12">Fulfillment Stage</h2>
              <div className="relative">
                <div className="absolute left-4 top-0 bottom-0 w-px bg-primary/10"></div>
                <div className="space-y-12 relative">
                  <div className="flex items-start gap-8">
                    <div className="w-8 h-8 rounded-full bg-warm-accent text-white flex items-center justify-center relative z-10 shrink-0 premium-shadow">
                      <span className="material-symbols-outlined text-sm font-extralight">check</span>
                    </div>
                    <div>
                      <h3 className="font-display text-xl mb-1">Acquisition Confirmed</h3>
                      <p className="font-body text-on-surface-variant font-light uppercase text-[10px] tracking-widest opacity-60">PHASE 01 COMPLETE</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-8 opacity-30">
                    <div className="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center relative z-10 shrink-0">
                      <span className="material-symbols-outlined text-sm font-extralight">inventory_2</span>
                    </div>
                    <div>
                      <h3 className="font-display text-xl mb-1">Artifact Preparation</h3>
                      <p className="font-body text-on-surface-variant font-light uppercase text-[10px] tracking-widest">PENDING VALIDATION</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-8 opacity-30">
                    <div className="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center relative z-10 shrink-0">
                      <span className="material-symbols-outlined text-sm font-extralight">local_shipping</span>
                    </div>
                    <div>
                      <h3 className="font-display text-xl mb-1">Global Dispatch</h3>
                      <p className="font-body text-on-surface-variant font-light uppercase text-[10px] tracking-widest">MANIFESTING ROUTE</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Logistics Summary */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <section className="bg-white rounded-[2.5rem] p-10 premium-shadow border border-primary/5">
                <h3 className="font-label-sm text-[10px] text-warm-accent-dark uppercase tracking-[0.3em] mb-6">DESTINATION</h3>
                <address className="not-italic font-body text-primary space-y-2 font-light">
                  <p className="font-display text-xl mb-2 text-primary font-normal">Jane Doe</p>
                  <p className="opacity-80 leading-relaxed">123 Minimalist Avenue<br />Suite 404<br />New York, NY 10012</p>
                  <p className="pt-4 text-warm-accent-dark uppercase text-[10px] tracking-widest font-normal">jane.doe@example.com</p>
                </address>
              </section>
              <section className="bg-white rounded-[2.5rem] p-10 premium-shadow border border-primary/5">
                <h3 className="font-label-sm text-[10px] text-warm-accent-dark uppercase tracking-[0.3em] mb-6">LOGISTICS</h3>
                <div className="font-body text-primary space-y-4 font-light">
                  <div className="pb-4 border-b border-primary/5">
                    <p className="font-display text-xl text-primary font-normal">Carbon Neutral Transit</p>
                    <p className="opacity-60 text-sm mt-1 uppercase tracking-widest">Expected window: May 24-26</p>
                  </div>
                  <p className="text-xs opacity-60 italic leading-relaxed">Authenticated through our verified sustainability partners.</p>
                </div>
              </section>
            </div>
          </div>

          {/* Right Column: Order Summary */}
          <div className="lg:col-span-5">
            <section className="bg-white rounded-[3rem] p-12 premium-shadow border border-primary/5 sticky top-40">
              <h2 className="font-display text-3xl mb-12">Artifact Manifest</h2>
              
              {/* Items */}
              <div className="space-y-8 mb-12 border-b border-primary/5 pb-12">
                {/* Item 1 */}
                <div className="flex gap-8 items-start group">
                  <div className="w-28 h-28 bg-surface rounded-2xl overflow-hidden shrink-0 premium-shadow-sm border border-primary/5">
                    <img alt="The Weekender Duffel" className="w-full h-full object-cover mix-blend-multiply group-hover:scale-110 smooth-transition" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDxa4BcEs_p-aJPL_oLsH3W39ictdrHzHoE94bVlP6_DMlb2vhWyMoeKQCDbVQZUvoKK8aJxkZMjatqxYwF_45Ao1QHYmCe0PA2duj6SG0Re52pLZz0jn1LcCYayREsNNmwZqNrFj_BbP1JbXfz_jEsMMYgRJVEzBf_30BrIM7GbkVhgFS5j63q4S6M4n-5p7gUnxTMIrS73Gjske6qf-52bTTYmJwSLi8r7wLCXDsdd2Fz0xh4679-oL45fk7T547U6nmuNmaEsng" />
                  </div>
                  <div className="flex-1 py-1">
                    <h4 className="font-display text-lg mb-1">The Weekender Duffel</h4>
                    <p className="font-body text-on-surface-variant font-light text-xs uppercase tracking-widest mb-4">MIDNIGHT BLACK</p>
                    <div className="flex justify-between items-center font-body text-primary font-medium text-lg">
                      <span className="text-on-surface-variant text-xs uppercase tracking-widest font-normal">QTY: 1</span>
                      <span>$245.00</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Totals */}
              <div className="space-y-6 font-body text-on-surface-variant font-light mb-12">
                <div className="flex justify-between">
                  <span className="text-xs uppercase tracking-widest">SUBTOTAL</span>
                  <span className="text-primary font-medium">$245.00</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-xs uppercase tracking-widest">SHIPPING</span>
                  <span className="text-warm-accent-dark font-medium uppercase tracking-widest">COMPLIMENTARY</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-xs uppercase tracking-widest">TAXES</span>
                  <span className="text-primary font-medium">$22.05</span>
                </div>
              </div>
              
              <div className="flex justify-between font-display text-4xl pt-8 border-t border-primary/10 mb-12">
                <span>Total</span>
                <span>$267.05</span>
              </div>
              
              <Link
                className="group relative w-full flex items-center justify-center py-6 bg-primary text-white font-label-sm text-[10px] tracking-[0.3em] rounded-full overflow-hidden smooth-transition"
                to="/"
              >
                <div className="absolute inset-0 bg-warm-accent translate-y-full group-hover:translate-y-0 smooth-transition"></div>
                <span className="relative z-10 flex items-center gap-3">
                  CONTINUE BROWSING
                  <span className="material-symbols-outlined text-[18px] group-hover:translate-x-2 smooth-transition">east</span>
                </span>
              </Link>
            </section>
          </div>
        </div>

        {/* Recommended Section */}
        <section className="mt-40 pt-40 border-t border-primary/5 animate-fade-up [animation-delay:600ms] [animation-fill-mode:forwards] opacity-0">
          <div className="text-center mb-24">
            <span className="font-label-sm text-warm-accent-dark mb-6 block uppercase tracking-[0.4em]">COMPLEMENTARY ARTIFACTS</span>
            <h2 className="font-display text-[3rem] md:text-[4rem] leading-none mb-6">For Your Next <span className="italic font-light">Ritual</span>.</h2>
            <p className="font-body text-on-surface-variant font-light text-xl">Curated essentials to accompany your new acquisition.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {/* Product Card 1 */}
            <Link className="group block" to="/product/essential-grooming-kit">
              <div className="aspect-[4/5] bg-surface rounded-[2.5rem] overflow-hidden premium-shadow border border-primary/5 mb-8">
                <img alt="Grooming Kit" className="w-full h-full object-cover group-hover:scale-110 smooth-transition mix-blend-multiply" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAR02jdOHqnTpByY32uk3bpmQQIBym7cw92EYJ2hNLnEB5MzrEeI6r5bbTpk6rXglBTictSfxkbCq95040QkXKkXcnDODZI4P0qUu9ju8C8PKHla08bZO-zCrzrxokodWllT4oUeuujt5FFqy5z3sQPJuG1g_ssMizTyFTDLrVgD2Kn4RZMjJxBJq3Z3ihMhOb5Fawtrh1Cv2tG9UAX_sNetW3MfyX81gmhW0yLKYqEzFBWQUXmd-GJDICu2tU1qEZTKzbd9c1IbOU" />
              </div>
              <h3 className="font-display text-2xl mb-2">Essential Grooming Kit</h3>
              <div className="flex justify-between items-baseline">
                <p className="font-body text-on-surface-variant font-light text-sm italic">The perfect companion.</p>
                <p className="font-display text-xl">$85.00</p>
              </div>
            </Link>
            
            {/* Product Card 2 */}
            <Link className="group block" to="/product/timepiece-01">
              <div className="aspect-[4/5] bg-surface rounded-[2.5rem] overflow-hidden premium-shadow border border-primary/5 mb-8">
                <img alt="Smart Watch" className="w-full h-full object-cover group-hover:scale-110 smooth-transition mix-blend-multiply" src="https://lh3.googleusercontent.com/aida-public/AB6AXuANmpOJak4cEXz4y4uPsE2QRmv5s9spn-pnddCkxttn7rO9kRelAVtrQCEAnFLu6n_Mre9KmnJu2GbPxWeOK76eFzXzv5Ti-4uVmR1gS5GjFyVdq8qLCfsOagivTkd9Lx4pIWdBXqhe-3fpa_4aX9fwYiPp3MBksV8NxuLpwPyqT5b-QeGO-S7S_1Fbl6vHgduY8lvmrMz_pnOar7QhHjvYEEMBbthhRFj_X-BBlMsdIVpMNkVn8BrYo4KnFT2oLdZJ4Au2pJeEcSk" />
              </div>
              <h3 className="font-display text-2xl mb-2">Timepiece 01</h3>
              <div className="flex justify-between items-baseline">
                <p className="font-body text-on-surface-variant font-light text-sm italic">Precision crafted.</p>
                <p className="font-display text-xl">$195.00</p>
              </div>
            </Link>
            
            {/* Product Card 3 */}
            <Link className="group block" to="/product/transit-sneaker">
              <div className="aspect-[4/5] bg-surface rounded-[2.5rem] overflow-hidden premium-shadow border border-primary/5 mb-8">
                <img alt="Travel Footwear" className="w-full h-full object-cover group-hover:scale-110 smooth-transition mix-blend-multiply" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBhecUlfYNbuPgiaaDOeNtbZaOzEYJqWU1aRbyuxE-Qtxfh5_LK6dKDXgCocAtYICKZ9WAUE7lgFmLiOk1aGVrsi2qMb3HbPM0-f03Rxe5Xp24Q2yVSfPXMfTQMLlC9BUWIbYWkMWn62phOe_cM-9NvX_ZhotisEyLxqQmro1JwuTtLkOLk4vcmx4xMVGp8k1WWKKVDSHHIH11ggX6nauJmxToYWCAtoDaMcEXWRx_rz3TYyT78z3rD4Atblw-1qSyvY2r8bqElO2I" />
              </div>
              <h3 className="font-display text-2xl mb-2">Transit Sneaker</h3>
              <div className="flex justify-between items-baseline">
                <p className="font-body text-on-surface-variant font-light text-sm italic">Lightweight comfort.</p>
                <p className="font-display text-xl">$130.00</p>
              </div>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
