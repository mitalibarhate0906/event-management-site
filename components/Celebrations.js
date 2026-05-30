'use client';

export default function Celebrations({ customServices }) {
  const staticCards = [
    {
      title: 'Birthday Parties',
      desc: 'Bespoke thematic celebrations for every milestone age.',
      icon: 'cake',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuATa43qo_8YYtLkczpF7pa-ZD1VcvupGgHZv1oeMHVcx93U_JQfouagSRf-lcN-ZLuoOi_71r2K5XsCdQoWWmV69EDn-V5uCbTWieMry1zUli7gkQ3JLSiGHLD7vyPlNR-TgcHP7zZ3vs4_1h4LnOMLSvyfHB92r3dE_h9RaXBAU1RB7u6rEmjlWGsAy1waKS6l9MTH-6Q_VMmgBMrPukXvr2vRcFocttfxDGHuVqiBm_61jNz_uWcwuiq-Oi5qUwvrjXRzuxU-OLM9',
      delay: 100
    },
    {
      title: 'Kids Events',
      desc: 'Imaginative, safe, and wildly fun experiences for children.',
      icon: 'diversity_1',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBNqc7Tpugl_26wMmT4jY70EhEdE06CmpLYtY-fb6M82FU40Eb9gDieSk5YOaakTd2FQkPJ4pGsOc--2enbIVNhsJyMEk_tyJjnLEaiG7Ce62JCHRfYV1JhVd2xq7henc5Ehuz9x1RwWtWEijYz6R3UOzB2BAr3i7XraHrVpwtz-FxOOGK8vq3tWoFdXt3sxjJnRHcxUVsVfLVbAu9jo68OmNa7UK4RikfqVTtwDa2c-keCp8ZV4s9wC_HfWI_4tiDJJZqpg4oEeWFd',
      delay: 200
    },
    {
      title: 'Corporate Gatherings',
      desc: 'Polished networking and team-building events for excellence.',
      icon: 'apartment',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCvSdYXfa8bU4IHsI0NYtCKsZ6qfkPKdA2Em4zn1GA_KK-pnO0ACEWRqw1gPbQSUAeRJ39zhh0SgNY1qNZvCRZ9jjAYmJZ-hYQB-HUGkJmjdQWgyP5GNE5byvmzR1qfRPDj1x4N-RJuO3aXTeBSx6h2fpIAHyrqcyAxPy8_rXYHvfczGj0Cbw48ax5eTxRiP9u25xm86-gWIw5JM4n9EtoQMjW1jy5i4i34xWftn28FlZQBNvpGCuMSM4M8w66-ORwFItVpfKYbqJGi',
      delay: 300
    },
    {
      title: 'Family Events',
      desc: 'Cherishing connections through beautifully curated family socials.',
      icon: 'favorite',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCo1a7oCgdB5-IiKqgf9tswLe-CGmxX0akKZSWRHiFKYjVm4YjWFDvGbv520K0GuERmxDzrD3zWBHW83MkRY8AQRCYbQZVWq2vEAMcJyjMVhKO_piNYBe1R-z98jT7enhz7418oU0rx-bVibuCTuO4cAUxstOJCgCiVcd1GfD0dd6HARjfsJjLnLimUBZT1ZKDAC7Mjjn1E_n2dtlCY48H2W42p8fW4oXeN7bebXkzwyCk-pioilKhuZFsUqocWgcxC7yfiW4GTpjeC',
      delay: 400
    }
  ];

  return (
    <section className="py-[160px] bg-surface-container-low relative z-20" id="parties">
      <div className="max-w-container-max mx-auto px-margin-desktop">
        
        <div className="text-center mb-20 reveal active section-observer">
          <span className="text-primary font-label-sm text-label-sm tracking-[0.3em] uppercase block mb-4">Joyous Moments</span>
          <h2 className="font-headline-lg text-headline-lg text-on-background mb-4">Celebrations Filled with Joy</h2>
        </div>

        {/* Static Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {staticCards.map((card) => (
            <div 
              key={card.title}
              className="group relative bg-surface-container-lowest p-8 rounded-xl border border-outline-variant hover-card-depth reveal active section-observer" 
              style={{ transitionDelay: `${card.delay}ms` }}
            >
              <div className="w-16 h-16 bg-primary-container/10 flex items-center justify-center rounded-full mb-8 group-hover:bg-primary-container transition-colors duration-500">
                <span className="material-symbols-outlined text-primary group-hover:text-on-primary-container">{card.icon}</span>
              </div>
              <h3 className="font-headline-md text-[24px] mb-4">{card.title}</h3>
              <p className="font-body-md text-body-md text-on-surface-variant mb-6">{card.desc}</p>
              <div className="h-[200px] w-full overflow-hidden rounded-lg">
                <img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" src={card.image} alt={card.title}/>
              </div>
            </div>
          ))}
        </div>

        {/* ════ Bespoke Custom Curation Grid ════ */}
        {customServices && customServices.length > 0 && (
          <div id="bespoke-curation-section" className="mt-24">
            <div className="text-center mb-16">
              <div className="h-[1px] w-24 mx-auto bg-gradient-to-r from-transparent via-[#d4af37]/60 to-transparent mb-6"></div>
              <span className="text-primary font-label-sm text-label-sm tracking-[0.3em] uppercase block mb-4">Elite Offerings</span>
              <h2 className="font-headline-lg text-headline-lg text-on-background mb-4">Bespoke Curation Catalog</h2>
              <p className="font-body-md text-body-md text-on-surface-variant max-w-xl mx-auto">
                Discover exclusive venues and custom event curations designed to create a singular expression of luxury.
              </p>
            </div>
            
            <div id="custom-services-grid" className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {customServices.map((service, index) => {
                const delay = (index + 1) * 100;
                return (
                  <div 
                    key={service._id || index}
                    className="group relative bg-surface-container-lowest p-8 rounded-xl border border-outline-variant hover-card-depth reveal active"
                    style={{ transitionDelay: `${delay}ms` }}
                  >
                    <div className="w-16 h-16 bg-primary-container/10 flex items-center justify-center rounded-full mb-8 group-hover:bg-primary-container transition-colors duration-500">
                      <span className="material-symbols-outlined text-primary group-hover:text-on-primary-container">
                        {service.category === 'Wedding' ? 'favorite' : service.category === 'Sport' ? 'sports_score' : 'auto_awesome'}
                      </span>
                    </div>
                    <h3 className="font-headline-md text-[24px] mb-4">{service.title}</h3>
                    <span className="px-2 py-0.5 border border-primary/30 text-primary font-label-sm text-[9px] rounded uppercase tracking-widest inline-block mb-4">
                      {service.category} Curation
                    </span>
                    <p className="font-body-md text-body-md text-on-surface-variant mb-6">{service.description}</p>
                    <div className="h-[200px] w-full overflow-hidden rounded-lg">
                      <img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" src={service.image} alt={service.title}/>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
