import { Link } from "react-router-dom";
import { Footer } from "../components/Footer";

export default function OrderTracking() {
  return (
    <div className="bg-surface text-primary antialiased min-h-screen flex flex-col">
      {/* Minimal Header for Focused Task */}
      <header className="bg-white/80 backdrop-blur-xl sticky top-0 w-full z-50 border-b border-primary/5 px-margin-mobile md:px-margin-desktop py-6 max-w-[1400px] mx-auto flex justify-between items-center transition-all duration-500">
        <Link className="flex items-center gap-3 text-on-surface-variant hover:text-primary smooth-transition group" to="/account">
          <span className="material-symbols-outlined text-[20px] font-extralight group-hover:-translate-x-1 smooth-transition">arrow_back</span>
          <span className="font-label-sm text-[10px] uppercase tracking-[0.2em]">SOCIETY PORTAL</span>
        </Link>
        <Link to="/" className="font-display text-[1.5rem] tracking-[-0.05em] text-primary hover:opacity-70 smooth-transition">
          LUMEN
        </Link>
        <div className="w-[100px] hidden md:block"></div> {/* Spacer for centering */}
      </header>

      <main className="flex-grow max-w-[1400px] mx-auto w-full px-margin-mobile md:px-margin-desktop py-32 grid grid-cols-1 lg:grid-cols-12 gap-16">
        {/* Page Header */}
        <div className="lg:col-span-12 mb-12 animate-fade-up">
          <span className="font-label-sm text-warm-accent-dark mb-4 block uppercase tracking-[0.3em]">ACQUISITION STATUS</span>
          <h1 className="font-display text-[4rem] md:text-[5rem] text-primary leading-none tracking-tight mb-4">
            Track <span className="italic font-light">Journey</span>.
          </h1>
          <p className="font-body text-on-surface-variant font-light text-lg">
            Order #LM-8492-BX • Estimated Arrival: May 24
          </p>
        </div>

        {/* Left Column: Tracking & Details */}
        <div className="lg:col-span-7 flex flex-col gap-12 animate-fade-up [animation-delay:200ms] [animation-fill-mode:forwards] opacity-0">
          {/* Map Container */}
          <div className="bg-white rounded-[3rem] overflow-hidden premium-shadow h-[400px] relative border border-primary/5">
            <img
              alt="Delivery Map"
              className="w-full h-full object-cover opacity-60 mix-blend-multiply"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBkMQXG3dM-JDSUnw4FliqLplEJ413iMV4EFgdbPT2srvd63FaZCJMR0hjM-PUtLMiOjV59uoIQ51Sk-f6Tjzil17yMyEdctKs7jrKpRSqZ8ZJ5KMpe-H9D5ibw93LKIw0g9zuKN_ORrDT2YFkExKGJIwUb0re-ZQfvjS36ddH-mZDDCufPJ83lUfdATsP2OfuOXsvfm5ZCAwLYIMSPYRPcBS8BT0e1yE8nBp341B5aN5T5tMpZUltllUQ09_Uxpke_zV1_5SNAAx0"
            />
            {/* Overlay Card on Map */}
            <div className="absolute bottom-8 left-8 right-8 bg-white/90 backdrop-blur-xl p-8 rounded-[2.5rem] premium-shadow border border-primary/5 flex items-center justify-between">
              <div className="flex items-center gap-6">
                <div className="w-14 h-14 rounded-full bg-warm-accent/10 flex items-center justify-center text-warm-accent-dark">
                  <span className="material-symbols-outlined font-extralight text-2xl">local_shipping</span>
                </div>
                <div>
                  <p className="font-label-sm text-[10px] text-on-surface-variant uppercase tracking-[0.2em] mb-1">CURRENT STAGE</p>
                  <p className="font-display text-2xl text-primary leading-tight">In Local Transit</p>
                </div>
              </div>
              <span className="material-symbols-outlined text-warm-accent-dark hidden sm:block animate-pulse">my_location</span>
            </div>
          </div>

          {/* Stepper / Progress */}
          <div className="bg-white rounded-[3rem] p-12 premium-shadow border border-primary/5">
            <h2 className="font-display text-3xl text-primary mb-12">Logistics Manifesto</h2>
            <div className="relative">
              <div className="absolute left-4 top-0 bottom-0 w-px bg-primary/10"></div>
              <div className="absolute left-4 top-0 h-3/4 w-px bg-warm-accent"></div>

              <div className="flex flex-col gap-12 relative z-10">
                <div className="flex items-start gap-8">
                  <div className="w-8 h-8 rounded-full bg-warm-accent text-white flex items-center justify-center shrink-0 mt-1 premium-shadow">
                    <span className="material-symbols-outlined text-sm font-extralight">check</span>
                  </div>
                  <div>
                    <p className="font-display text-xl text-primary mb-1">Registration Confirmed</p>
                    <p className="font-body text-on-surface-variant font-light text-sm uppercase tracking-widest">May 20, 09:41 • Processing Vault</p>
                  </div>
                </div>

                <div className="flex items-start gap-8">
                  <div className="w-8 h-8 rounded-full bg-warm-accent text-white flex items-center justify-center shrink-0 mt-1 premium-shadow">
                    <span className="material-symbols-outlined text-sm font-extralight">check</span>
                  </div>
                  <div>
                    <p className="font-display text-xl text-primary mb-1">Dispatched</p>
                    <p className="font-body text-on-surface-variant font-light text-sm uppercase tracking-widest">May 21, 14:22 • Global Hub</p>
                  </div>
                </div>

                <div className="flex items-start gap-8">
                  <div className="w-8 h-8 rounded-full bg-white border border-warm-accent text-warm-accent flex items-center justify-center shrink-0 mt-1 premium-shadow">
                    <div className="w-2.5 h-2.5 rounded-full bg-warm-accent animate-pulse"></div>
                  </div>
                  <div>
                    <p className="font-display text-xl text-primary mb-1">In Local Transit</p>
                    <p className="font-body text-on-surface-variant font-light text-sm uppercase tracking-widest">May 24, 07:15 • Regional Port</p>
                    <div className="mt-6 p-6 bg-surface rounded-[1.5rem] text-on-surface-variant font-body font-light text-base border border-primary/5 leading-relaxed">
                      Assigned to priority logistics unit. Expected handover cycle initialized for today.
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-8 opacity-20">
                  <div className="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center shrink-0 mt-1">
                    <span className="material-symbols-outlined text-sm font-extralight">home</span>
                  </div>
                  <div>
                    <p className="font-display text-xl text-primary mb-1">Handover Complete</p>
                    <p className="font-body text-on-surface-variant font-light text-sm uppercase tracking-widest">AWAITING CYCLE</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Context & Support */}
        <div className="lg:col-span-5 flex flex-col gap-12 animate-fade-up [animation-delay:400ms] [animation-fill-mode:forwards] opacity-0">
          {/* Items in Shipment */}
          <div className="bg-white rounded-[3rem] p-12 premium-shadow border border-primary/5">
            <h3 className="font-display text-3xl text-primary mb-8">Shipment Manifest</h3>
            <div className="flex flex-col gap-8">
              {/* Item 1 */}
              <div className="flex items-center gap-6 group">
                <div className="w-24 h-24 rounded-2xl overflow-hidden bg-surface shrink-0 relative premium-shadow-sm border border-primary/5">
                  <img
                    alt="Grooming Kit"
                    className="w-full h-full object-cover group-hover:scale-110 smooth-transition mix-blend-multiply"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCqOt6dvEBSU1PTnUAPSpcPpnm-_c7dC5cbxNoKsPpwjs-RdG65nQT2XQ6t39nShj9VR7yDh_-SdVbIGNX9kkHKEqkZQ6fmr5YlPH0rjBTYDvhd195qNXZjxOjnLCNd6260xvnWOhAplXghj0R67rHb88q8Ua1qMm056CsmWgx6_sp-7sRZIbH0LpYLtNK77JdgwbG3LfgDa7k26eJo92zt7bTEfiup-Etmhw-PPpnu2JUR1YGeT8Yteasj7igxtJEh5wvy5P2buHk"
                  />
                </div>
                <div className="flex-grow">
                  <p className="font-display text-lg text-primary font-normal">Essential Grooming Set</p>
                  <p className="font-body text-on-surface-variant font-light text-sm uppercase tracking-widest mt-1">QTY: 1 • REFERENCE: #GR-092</p>
                </div>
              </div>

              {/* Item 2 */}
              <div className="flex items-center gap-6 group">
                <div className="w-24 h-24 rounded-2xl overflow-hidden bg-surface shrink-0 relative premium-shadow-sm border border-primary/5">
                  <img
                    alt="Travel Accessory"
                    className="w-full h-full object-cover group-hover:scale-110 smooth-transition mix-blend-multiply"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDSoYaPWiR-OYFdlz80vKm1vSNGdmouSqBL4yKC16Yjdosj_o6mEqUnVvMJSJRQoVYPoZeYYlMRDxnOuXcC9FMVDSaZGrOZ3FUQlx3lsb-3co_VEWbZ5LzBt9yeNHzEUCbL9Ixqxqtzc4JSbnZaIBsSt2nTPaXXCu4hCqHfUwXtOlNvzhGctIylnmPWAp3xymf4-cfxki0IJwP7TUNLAxzm0fLajy8YvgZyv6TC6xZPudPkvbknjveuXmopQgVwOESu8M8zp3pW92c"
                  />
                </div>
                <div className="flex-grow">
                  <p className="font-display text-lg text-primary font-normal">Leather Travel Folio</p>
                  <p className="font-body text-on-surface-variant font-light text-sm uppercase tracking-widest mt-1">QTY: 1 • OBSIDIAN BLACK</p>
                </div>
              </div>
            </div>
          </div>

          {/* Sustainability Note */}
          <div className="bg-white rounded-[2.5rem] p-10 premium-shadow border border-primary/5 flex items-start gap-6 group hover:-translate-y-2 smooth-transition">
            <div className="w-14 h-14 rounded-full bg-warm-accent/5 flex items-center justify-center text-warm-accent-dark shrink-0">
              <span className="material-symbols-outlined font-extralight text-2xl group-hover:rotate-12 smooth-transition">eco</span>
            </div>
            <div>
              <h4 className="font-label-sm text-[10px] uppercase tracking-[0.2em] text-warm-accent-dark mb-2">NEUTRAL CIRCLE</h4>
              <p className="font-body text-primary/80 font-light text-sm leading-relaxed">
                The emissions for this transit have been meticulously offset through our verified forestry protection partners.
              </p>
            </div>
          </div>

          {/* Help & Support */}
          <div className="bg-primary rounded-[3rem] p-12 flex flex-col justify-center text-center premium-shadow overflow-hidden relative group">
            <div className="absolute inset-0 bg-warm-accent translate-y-full group-hover:translate-y-0 smooth-transition opacity-20"></div>
            <span className="material-symbols-outlined text-4xl text-white font-extralight mb-6 relative z-10 transition-transform duration-700 group-hover:scale-110">support_agent</span>
            <h4 className="font-display text-2xl text-white mb-4 relative z-10">Concierge Support</h4>
            <p className="font-body text-white/70 font-light mb-10 relative z-10 max-w-xs mx-auto">
              Our specialists are standing by to assist with any logistical inquiries.
            </p>
            <button className="group/btn relative px-10 py-5 bg-white text-primary rounded-full font-label-sm text-[10px] tracking-[0.3em] smooth-transition overflow-hidden premium-shadow z-10 uppercase">
               <div className="absolute inset-0 bg-warm-accent translate-y-full group-hover/btn:translate-y-0 smooth-transition"></div>
               <span className="relative z-10 text-primary group-hover/btn:text-white smooth-transition">CONNECT NOW</span>
            </button>
          </div>
        </div>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
