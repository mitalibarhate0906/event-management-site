export default function Weddings() {
  return (
    <section className="pt-[100px] pb-[160px] bg-surface relative overflow-hidden z-20" id="weddings">
      
      {/* Brand Monogram & Vertical Scroll Guide */}
      <div className="flex flex-col items-center text-center mb-24 relative z-10 reveal active section-observer">
        {/* Brand Crest "A" */}
        <div className="w-14 h-14 rounded-full border border-[#d4af37]/30 flex items-center justify-center mb-6 bg-gradient-to-b from-[#1c1a16] to-[#0c0b09] shadow-[0_0_20px_rgba(212,175,55,0.05)]">
          <span className="font-headline-lg text-[22px] text-[#d4af37] select-none tracking-normal" style={{ fontFamily: "var(--font-bodoni-moda), serif" }}>A</span>
        </div>
        {/* Brand Tagline */}
        <span className="text-[#ede9e0]/40 font-label-sm text-[10px] tracking-[0.4em] uppercase mb-4 block">The Aurelian Experience</span>
        <h3 className="font-headline-md text-[24px] text-transparent bg-clip-text bg-gradient-to-r from-[#f5d76e] via-[#d4af37] to-[#f5d76e] tracking-wide mb-8" style={{ fontFamily: "var(--font-bodoni-moda), serif", fontStyle: "italic" }}>
          Curating the Extraordinary
        </h3>
        {/* Pulsing Vertical Line */}
        <div className="relative h-24 w-[1px] overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-[#d4af37]/60 via-[#d4af37]/20 to-transparent"></div>
          <div className="absolute top-0 left-0 w-full h-[30%] bg-gradient-to-b from-transparent via-[#f5d76e] to-transparent animate-scroll-line"></div>
        </div>
      </div>

      <div className="max-w-container-max mx-auto px-margin-desktop">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter items-center">
          
          <div className="md:col-span-5 reveal active section-observer">
            <span className="text-primary font-label-sm text-label-sm tracking-[0.3em] uppercase block mb-4">Curation</span>
            <h2 className="font-headline-lg text-headline-lg text-on-background mb-8 leading-tight">Dream Weddings Crafted with Perfection</h2>
            <p className="font-body-md text-body-md text-on-surface-variant mb-12 leading-relaxed">
              From intimate coastal elopements to grand palace celebrations, we orchestrate every detail with cinematic precision and ethereal elegance. Our bespoke approach ensures your love story is told through timeless aesthetics.
            </p>
            <ul className="space-y-6">
              <li className="flex items-center gap-4 group">
                <span className="material-symbols-outlined text-primary group-hover:scale-110 transition-transform">auto_awesome</span>
                <span className="font-body-md text-body-md text-on-surface">Destination Weddings &amp; Concierge</span>
              </li>
              <li className="flex items-center gap-4 group">
                <span className="material-symbols-outlined text-primary group-hover:scale-110 transition-transform">palette</span>
                <span className="font-body-md text-body-md text-on-surface">Artisanal Stage &amp; Decor Design</span>
              </li>
              <li className="flex items-center gap-4 group">
                <span className="material-symbols-outlined text-primary group-hover:scale-110 transition-transform">restaurant</span>
                <span className="font-body-md text-body-md text-on-surface">Catering &amp; Sensory Experiences</span>
              </li>
            </ul>
          </div>

          <div className="md:col-span-7 grid grid-cols-2 gap-4 relative reveal active section-observer" style={{ transitionDelay: '200ms' }}>
            <div className="space-y-4 pt-12">
              <img 
                className="w-full h-[400px] object-cover rounded-xl shadow-2xl hover:scale-[1.05] transition-transform duration-700" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAkbGkJSp3MEISvRTXjRtEiWQx3eNGNIbWhcHpJ0rRTpzUlDdZb5Y2I6Bzc5n1LvstC8OshqOayQTBYFodvjOSj3fzOTvj6D2nNhgYCNkNLG6THUxjMyJUR3U-bKCKUGEQicT2bzBapWcrbGEr3YDfAFcWZq0R7XxFRRkX_XOOYPPiI90_CEhs4eogVYKfZ78GpmVminPZYH8WDSJA_H5x4sCrMOXhAmaT6UaXm-HtvRn1yL2FMCp1TT-8usioMSHnFV8ZDlXZBrlJg" 
                alt="Wedding Couple Portrait" 
              />
            </div>
            <div className="space-y-4">
              <div className="h-[250px] bg-primary-container/10 flex items-center justify-center rounded-xl p-8 border border-outline-variant hover-card-depth">
                <p className="font-headline-md text-headline-md text-primary text-center italic">"The peak of sophistication."</p>
              </div>
              <img 
                className="w-full h-[300px] object-cover rounded-xl shadow-2xl hover:scale-[1.05] transition-transform duration-700" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCz2a9ntibVWUw3FtLiEKQTtD5COc-nXULcgdII8ODasSLpEGvGvPqhhVXlYg6ZAPSNqeum9tU_S6Nd-gv9muJ6uv9rmhtuIxt3kDnfgr6s4z5TrgN_ZeFJ-YUg0kYzC6nN09paqTPEc9n92pULVGE8TMbMuAgSiNokjVnZb45fwKPi_BVY_QDbSzg4AkzU7mfMZdX7NFCkHHit50KzWLwGgMDwTIdrkpsQvpyFKz6LhsTFIwj1xMfLH4VBs0Jtez5d8AyvLE8siFGZ" 
                alt="European Villa wedding reception design" 
              />
            </div>
            <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] bg-[radial-gradient(circle,rgba(212,175,55,0.05)_0%,transparent_70%)]"></div>
          </div>

        </div>
      </div>
    </section>
  );
}
