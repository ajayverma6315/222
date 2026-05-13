import { TopNavBar } from "../components/TopNavBar";
import { Footer } from "../components/Footer";

export default function Story() {
  return (
    <div className="bg-background text-on-background font-body-md antialiased selection:bg-secondary-container selection:text-on-secondary-container min-h-screen">
      <TopNavBar />

      <main>
        {/* Luxury Hero Section */}
        <section className="w-full pt-40 pb-32 px-margin-mobile md:px-margin-desktop max-w-[1400px] mx-auto animate-fade-up">
          <div className="text-center max-w-4xl mx-auto">
            <span className="font-label-sm text-warm-accent-dark mb-8 block uppercase tracking-[0.4em]">OUR MANIFESTO</span>
            <h1 className="font-display text-[4.5rem] md:text-[7.5rem] text-primary leading-[0.85] tracking-tight mb-12">
              Quiet <span className="italic font-light">Confidence</span>.<br />
              Digital <span className="italic font-light">Permanence</span>.
            </h1>
            <p className="font-body text-body-lg text-on-surface-variant max-w-2xl mx-auto font-light leading-relaxed text-xl">
              LUMEN was born from a pursuit of clarity in a cluttered world. We design minimalist, premium lifestyle essentials that elevate the singular moments of your day.
            </p>
          </div>
        </section>

        {/* The Founders' Story - Editorial Layout */}
        <section className="w-full pb-40 px-margin-mobile md:px-margin-desktop max-w-[1600px] mx-auto animate-fade-up [animation-delay:200ms]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-24 items-center">
            <div className="lg:col-span-7 relative aspect-[4/5] lg:aspect-auto lg:h-[900px] rounded-[3rem] overflow-hidden premium-shadow group">
              <img
                alt="The Founders"
                className="w-full h-full object-cover smooth-transition group-hover:scale-105"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDvzUqXLIC0nEp2xhpW-EyCIUglQ-BCuQ3LeGc1dZyG_KPObm7z7gUQoAiFwaC07JkruFnYq-fNY_5qvLxMC_EdUy7H_39PGHOHOtM_i3B9NdELOvUO8wuOcci3BGZxfVjdaYhgxP2a6UwfXesvQ9pWTe5ET_pvcTmzJsZ1PuiELT5eYOCjmqsQx-Sykh7E3pGmOi1oBCBCdcsBr8jofFEQ43zRUqE4YEHPpzYYLOC7JjMZkKzZZcQEldrVCnHjLcULIc0CmX-HlmU"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent"></div>
              <div className="absolute bottom-16 left-16 text-white max-w-sm">
                 <span className="font-label-sm text-[10px] tracking-[0.4em] uppercase mb-4 block">PORTRAIT — 01</span>
                 <p className="font-body italic text-lg font-light">"We strip away the noise until only the soul of the object remains."</p>
              </div>
            </div>
            <div className="lg:col-span-5 px-4">
              <span className="font-label-sm text-warm-accent-dark mb-8 block uppercase tracking-[0.3em]">GENESIS</span>
              <h2 className="font-display text-[3.5rem] md:text-[4.5rem] text-primary mb-10 leading-[0.9] tracking-tight">
                The Origin of <span className="italic font-light">Intent</span>.
              </h2>
              <div className="space-y-8 font-body text-on-surface-variant font-light leading-relaxed text-lg">
                <p>
                  Founded by a collective of industrial architects, LUMEN emerged as a necessary response to the exhaustion of disposable culture. The journey began in a clinical studio in Copenhagen with a singular vision: objects that hold intrinsic value.
                </p>
                <p>
                  Every material choice is a debate. Every finish is a ritual. We believe true luxury lies in the quiet reliability of well-crafted tools that become extensions of your own personality.
                </p>
                <div className="pt-8">
                   <div className="w-16 h-px bg-warm-accent mb-6"></div>
                   <p className="font-display text-2xl text-primary leading-tight">— L. & M., FOUNDERS</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Principles - Premium Bento */}
        <section className="w-full py-40 bg-surface-container-low border-y border-primary/5">
          <div className="max-w-[1400px] mx-auto px-margin-mobile md:px-margin-desktop">
            <div className="text-center mb-32 animate-fade-up">
              <span className="font-label-sm text-warm-accent-dark mb-6 block">THE ARCHITECTURE</span>
              <h2 className="font-display text-[4rem] md:text-[5rem] text-primary tracking-tight leading-[0.9]">
                Principles of <span className="italic font-light">Minimalism</span>.
              </h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
              <div className="md:col-span-8 group animate-fade-up">
                <div className="relative aspect-[16/9] rounded-[3rem] overflow-hidden premium-shadow group-hover:premium-shadow-hover smooth-transition">
                  <img
                    alt="Precision"
                    className="absolute inset-0 w-full h-full object-cover smooth-transition group-hover:scale-110 grayscale mix-blend-multiply opacity-80"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCrarcWiwZ2v_AGgLLNj_d8slBycxDQtyCirGEIMDlpRWdRVeyyz7Xs_xZHf558hJMO9YafMpH5rwKJNvgLtyelpiOPCIV6Y6H5FUWWwVsrHkwnbxWq5XcRki54RV2bmTM2gKbZwU-U6VL8frUHwODzqjeg6AKvGeQkhG-LWFAfUAqHisnPWTw96fcGG7Gr18UCYrxFFS-DYlpOHWuwRB1B5Szcb0NamxCiG1GlVLfI0BzUiJ2R3j0IJqI22CGROA5bh-9sJsyQZ9w"
                  />
                  <div className="absolute bottom-12 left-12 right-12 bg-white/90 backdrop-blur-xl p-12 rounded-[2rem] premium-shadow translate-y-8 group-hover:translate-y-0 smooth-transition">
                     <h3 className="font-display text-4xl text-primary mb-4">Functional Honesty</h3>
                     <p className="font-body text-on-surface-variant font-light leading-relaxed max-w-md">Design should never obscure purpose. We celebrate the inherent logic of the objects we create.</p>
                  </div>
                </div>
              </div>

              <div className="md:col-span-4 group animate-fade-up [animation-delay:200ms]">
                <div className="bg-white rounded-[3rem] p-16 h-full flex flex-col justify-center text-center premium-shadow group-hover:premium-shadow-hover smooth-transition">
                   <div className="w-16 h-16 rounded-full bg-surface-container mx-auto mb-10 flex items-center justify-center">
                      <span className="material-symbols-outlined text-primary font-extralight text-3xl">all_inclusive</span>
                   </div>
                   <h3 className="font-display text-3xl text-primary mb-6">Timeless Aura</h3>
                   <p className="font-body text-on-surface-variant font-light leading-relaxed">Ignoring fleeting aesthetics in favor of immutable proportions and enduring raw materials.</p>
                </div>
              </div>

              <div className="md:col-span-4 group animate-fade-up [animation-delay:400ms]">
                <div className="bg-primary rounded-[3rem] p-16 h-full flex flex-col justify-center text-center premium-shadow transition-all duration-700 group-hover:bg-warm-accent-dark">
                   <div className="w-16 h-16 rounded-full bg-white/10 mx-auto mb-10 flex items-center justify-center">
                      <span className="material-symbols-outlined text-white font-extralight text-3xl">texture</span>
                   </div>
                   <h3 className="font-display text-3xl text-white mb-6">Tactile Ritual</h3>
                   <p className="font-body text-white/70 font-light leading-relaxed">The weight, the temperature, the friction. How a product communicates through touch.</p>
                </div>
              </div>

              <div className="md:col-span-8 group animate-fade-up [animation-delay:600ms]">
                <div className="relative aspect-[16/9] rounded-[3rem] overflow-hidden premium-shadow group-hover:premium-shadow-hover smooth-transition">
                  <img
                    alt="Sustainable"
                    className="absolute inset-0 w-full h-full object-cover smooth-transition group-hover:scale-110 mix-blend-multiply opacity-80"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBMSYq8JixK4reM5x65LKIYB_T-0K-pYMb_NBCvTKX9Vwbxqf_D6Du3VN5fmtNSNcxDVXh0wqQmcnhm3d_iHrwznm4uua2fRzi1kpyvjsFTt7ueFyJ0NlQkuxLrEOQdnX1c7eN5efOFwINrf4I6YyVqudcQwfEBnnveakDupLGGctJmFS2hZvVIw4CZ_v3z63t2i_2Wz-ZtlrCNAwWgellHcc_S0lndel8f9AQBlfNHnuHoSHgHHXDP-pym0b74YYpJRhDGs3rX4Xk"
                  />
                  <div className="absolute bottom-12 left-12 right-12 bg-white/90 backdrop-blur-xl p-12 rounded-[2rem] premium-shadow translate-y-8 group-hover:translate-y-0 smooth-transition">
                     <h3 className="font-display text-4xl text-primary mb-4">Eternal Utility</h3>
                     <p className="font-body text-on-surface-variant font-light leading-relaxed max-w-md">True sustainability is the refusal to create anything that requires replacement. We build for lifetimes.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Craftsmanship Gallery */}
        <section
          className="w-full pb-section-gap px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto fade-up delay-400"
        >
          <div className="mb-12">
            <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary">Uncompromising Craft</h2>
            <p className="font-body-md text-body-md text-on-surface-variant mt-4 max-w-2xl">
              Examining the microscopic details that define our quality. From
              aerospace-grade titanium to ethically sourced full-grain leather.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
            <div className="group relative overflow-hidden rounded-[20px] aspect-[4/5]">
              <img
                alt="Leather Detail"
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                data-alt="Macro photography of premium, full-grain black leather showing its rich texture and subtle grain. The lighting is dramatic and raking, emphasizing the tactile quality of the material. The aesthetic is luxurious, moody, and highly detailed, utilizing deep blacks and subtle highlights to convey a sense of superior craftsmanship and enduring quality."
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCoBcb5Nwm3sTEolETzVuUE9pieaizcypbFK32qCPuFu7e9f529LT2h262pbVmzGD_05zDiPOTXb8kQYIC66JwsGNwwj6XKcuhHASs1iMIaUgkJzKg6mNNG-ItxHrKzjGZjNZbbVEgyMhYD6Tiufo_n6AT9KN4u6DRSkjjVA3pNfeOEq_VUyli1WNwYR_ups88HceXlElEpdWbWIr84bvK-SHuiJde_eg7GZCKlzNDloMRPlZzyaq7pJK6YNqq7JOzCeiS4NBNyBsE"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-8">
                <p className="text-white font-label-sm text-label-sm tracking-wider uppercase">
                  Full-Grain Leather
                </p>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-[20px] aspect-[4/5] md:-translate-y-12">
              <img
                alt="Metal Machining"
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                data-alt="A stunning close-up of a brushed titanium surface with precise, machined edges. The cool, metallic sheen is highlighted by clean, white studio lighting, creating sharp reflections. The visual style is industrial yet highly refined, typical of high-end consumer electronics or luxury watches. The mood speaks to precision, durability, and modern engineering."
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCZHbXSTL93_3P_QkxuW_vfFqHfxx2RIKc0THon0XefM0ohxBFQk4j0Y5A7vLWa0xdjK2d6ojMyA08hL2C6pCaW9TZHN4Di5KdAmxHBNXTr5lgOWam4dVX93C4fhlQomSOUir4iidl7y_ls1dx2wOOiUBXBc1D0iXq5EXYoyzp-Ke71wzoDl5__u71ohNwO-rdJHGj64RkTuMWRJlOCs7cR_DAHpuDid4D5yEDPU4_oQwRbhWZT4uJHV10d9FWVcg3Os2P_ESW4XFE"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-8">
                <p className="text-white font-label-sm text-label-sm tracking-wider uppercase">
                  Aerospace Titanium
                </p>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-[20px] aspect-[4/5]">
              <img
                alt="Glass Detail"
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                data-alt="An abstract, macro shot of curved, frosted glass interacting with soft light. The image features smooth, organic gradients of light and shadow, creating a sense of calm and purity. The color palette is monochromatic, focusing on subtle whites and grays. The aesthetic is clean, minimalist, and perfectly aligned with a premium lifestyle brand's visual identity."
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDXtpXUtBgLl3UiPY8zBRrFzAIjg79ecslBkzTXVqsw38p4otF0m8HsXr3b_XnA1OCLHkDH5HGcOjIOPg3UId1mJQXg0Zf2kf35Bnbpa8XfvnvdWMOzxD9_5Z7THFzdZ0Y46wJC_guYj4Hi3mq-VOaLhO-uL10skQK4hBWsNYovYq-A-K5wIt1vkX-d7Arj4lOooJIXgw5OQc5LKD_gmdH7-s5uqSwzO1SMg-RwWs8PchAbqnEUNIj_FykyBi5ywYMLZr6ZOMMGOQg"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-8">
                <p className="text-white font-label-sm text-label-sm tracking-wider uppercase">
                  Shatter-Resistant Glass
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
