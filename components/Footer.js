export default function Footer() {
  return (
    <footer className="mt-[160px] border-t border-white/10" style={{ background: 'linear-gradient(180deg, #1a1810, #0d0c08)' }}>
      <div className="max-w-container-max mx-auto px-margin-desktop py-16 flex flex-col md:flex-row justify-between items-center">
        
        <div 
          className="font-headline-md text-headline-md mb-8 md:mb-0 select-none cursor-pointer" 
          style={{ 
            background: 'linear-gradient(135deg, #d4af37, #f5d76e)', 
            WebkitBackgroundClip: 'text', 
            WebkitTextFillColor: 'transparent', 
            backgroundClip: 'text' 
          }}
          onClick={() => typeof window !== 'undefined' && window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          AURELIAN
        </div>
        
        <div className="flex gap-8 mb-8 md:mb-0">
          <a className="font-body-md text-body-md text-white/50 hover:text-[#d4af37] transition-colors duration-300" href="#">Privacy Policy</a>
          <a className="font-body-md text-body-md text-white/50 hover:text-[#d4af37] transition-colors duration-300" href="#">Terms of Service</a>
          <a className="font-body-md text-body-md text-white/50 hover:text-[#d4af37] transition-colors duration-300" href="#">Sustainability</a>
          <a className="font-body-md text-body-md text-white/50 hover:text-[#d4af37] transition-colors duration-300" href="#">Press</a>
        </div>
        
        <div className="font-body-md text-body-md text-white/30">
          © 2026 Aurelian Events. All rights reserved.
        </div>

      </div>
    </footer>
  );
}
