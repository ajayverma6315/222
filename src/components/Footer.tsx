import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer className="w-full pt-32 pb-16 bg-surface overflow-hidden">
      <div className="max-w-[1600px] mx-auto px-margin-mobile md:px-margin-desktop">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 md:gap-24 mb-32">
          {/* Brand Info */}
          <div className="md:col-span-4">
            <Link
              className="font-display text-[2rem] tracking-tight text-primary block mb-8"
              to="/"
            >
              LUMEN
            </Link>
            <p className="font-body text-body-md text-on-surface-variant font-light mb-12 max-w-xs leading-relaxed">
              Curated essentials for the discerning minimalist. Designed with intention, crafted for longevity.
            </p>
            <div className="flex gap-6">
              <a href="#" className="w-10 h-10 rounded-full border border-primary/10 flex items-center justify-center text-primary group hover:bg-primary hover:text-white smooth-transition">
                 <span className="material-symbols-outlined text-[18px]">public</span>
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-primary/10 flex items-center justify-center text-primary group hover:bg-primary hover:text-white smooth-transition">
                 <span className="material-symbols-outlined text-[18px]">share</span>
              </a>
            </div>
          </div>
          
          <div className="md:col-span-1"></div>
          
          {/* Navigation Sections */}
          <div className="md:col-span-2">
            <h4 className="font-label-sm text-[11px] tracking-[0.2em] text-primary uppercase mb-10">COLLECTIONS</h4>
            <div className="flex flex-col gap-5">
              <Link className="font-body text-body-sm text-on-surface-variant hover:text-primary smooth-transition w-fit" to="/travel">Carry Systems</Link>
              <Link className="font-body text-body-sm text-on-surface-variant hover:text-primary smooth-transition w-fit" to="/accessories">Personal Objects</Link>
              <Link className="font-body text-body-sm text-on-surface-variant hover:text-primary smooth-transition w-fit" to="/grooming">Body & Mind</Link>
            </div>
          </div>
          
          <div className="md:col-span-2">
            <h4 className="font-label-sm text-[11px] tracking-[0.2em] text-primary uppercase mb-10">COMPANY</h4>
            <div className="flex flex-col gap-5">
              <Link className="font-body text-body-sm text-on-surface-variant hover:text-primary smooth-transition w-fit" to="/journal">The Journal</Link>
              <Link className="font-body text-body-sm text-on-surface-variant hover:text-primary smooth-transition w-fit" to="/story">Our Story</Link>
              <Link className="font-body text-body-sm text-on-surface-variant hover:text-primary smooth-transition w-fit" to="/support#sustainability">Sustainability</Link>
            </div>
          </div>
          
          <div className="md:col-span-3">
             <h4 className="font-label-sm text-[11px] tracking-[0.2em] text-primary uppercase mb-10">NEWSLETTER</h4>
             <p className="font-body text-body-sm text-on-surface-variant mb-6 leading-relaxed">
               Join our circle for exclusive early access and stories of intentional living.
             </p>
             <form className="relative group">
               <input 
                type="email" 
                placeholder="Email address"
                className="w-full bg-transparent border-b border-primary/20 py-4 focus:outline-none focus:border-primary smooth-transition font-body text-body-sm"
               />
               <button className="absolute right-0 top-1/2 -translate-y-1/2 text-primary hover:translate-x-2 smooth-transition">
                 <span className="material-symbols-outlined text-[20px]">east</span>
               </button>
             </form>
          </div>
        </div>
        
        {/* Large Brand Signature */}
        <div className="relative mb-16 select-none opacity-5 group">
           <h2 className="font-display text-[12vw] tracking-tighter text-primary leading-none text-center">
             LUMEN LIFESTYLE
           </h2>
        </div>

        <div className="pt-12 border-t border-primary/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="font-label-sm text-[10px] text-on-surface-variant tracking-[0.1em]">
            &copy; {new Date().getFullYear()} LUMEN LIFESTYLE. ALL RIGHTS RESERVED.
          </p>
          <div className="flex gap-10">
            <Link className="font-label-sm text-[10px] text-on-surface-variant hover:text-primary tracking-[0.1em] smooth-transition" to="/privacy">Privacy Policy</Link>
            <Link className="font-label-sm text-[10px] text-on-surface-variant hover:text-primary tracking-[0.1em] smooth-transition" to="/terms">Terms of Service</Link>
            <Link className="font-label-sm text-[10px] text-on-surface-variant hover:text-primary tracking-[0.1em] smooth-transition" to="/support">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
