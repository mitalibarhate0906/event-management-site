'use client';

export default function Navigation({ 
  activeSection, 
  isPlaying, 
  toggleAudio, 
  isLightTheme, 
  toggleTheme, 
  scrolled 
}) {
  const links = [
    { label: 'Home', target: '#home', id: 'home' },
    { label: 'Weddings', target: '#weddings', id: 'weddings' },
    { label: 'Parties', target: '#parties', id: 'parties' },
    { label: 'Sports Events', target: '#sports', id: 'sports' },
    { label: 'Contact', target: '#contact', id: 'contact' },
  ];

  return (
    <nav 
      id="main-nav" 
      className={`fixed top-0 w-full z-50 px-6 md:px-margin-desktop py-6 flex justify-between items-center transition-all duration-500 border-b ${
        scrolled 
          ? 'py-4 bg-surface/90 border-b-2 shadow-sm backdrop-blur-xl' 
          : 'bg-transparent border-white/10'
      }`}
    >
      <div 
        className="font-headline-md text-[28px] md:text-headline-md text-primary tracking-tighter cursor-pointer select-none"
        onClick={() => typeof window !== 'undefined' && window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        AURELIAN
      </div>
      
      <div className="hidden md:flex gap-12">
        {links.map((link) => {
          const isActive = activeSection === link.id;
          return (
            <a 
              key={link.id}
              href={link.target}
              className={`nav-menu-link font-label-sm text-label-sm pb-1 transition-all duration-300 ease-out ${
                isActive 
                  ? 'text-primary font-bold border-b-2 border-primary' 
                  : 'text-on-surface/85'
              }`}
            >
              {link.label}
            </a>
          );
        })}
      </div>

      <div className="flex items-center gap-4">
        {/* Ambient Audio Toggle */}
        <button 
          id="audio-toggle" 
          onClick={toggleAudio}
          className="flex items-center gap-2 px-3 py-1.5 border border-white/10 rounded-full bg-on-background/20 backdrop-blur-md hover:border-primary-container/40 transition-all text-left"
        >
          <span className="material-symbols-outlined text-[16px] text-primary-container">
            {isPlaying ? 'volume_up' : 'volume_off'}
          </span>
          <span className="font-label-sm text-[9px] tracking-wider text-surface-container-lowest/80 uppercase">
            {isPlaying ? 'Playing' : 'Mute'}
          </span>
        </button>

        {/* Theme Toggle */}
        <button 
          id="theme-toggle" 
          onClick={toggleTheme}
          title="Toggle Light/Dark Theme"
          className="flex items-center justify-center w-9 h-9 rounded-full border border-white/10 bg-on-background/20 backdrop-blur-md hover:border-primary-container/40 transition-all text-[#d4af37]"
        >
          <span className="material-symbols-outlined text-[18px]">
            {isLightTheme ? 'dark_mode' : 'light_mode'}
          </span>
        </button>

        <a 
          href="/admin/login" 
          className="hidden sm:inline-block font-label-sm text-[10px] tracking-widest text-on-surface/60 hover:text-primary transition-all uppercase mr-2"
          title="Administrative Control Center Access"
        >
          Admin Login
        </a>

        <a 
          href="#contact" 
          className="gradient-btn-gold px-6 md:px-8 py-2.5 font-label-sm text-label-sm uppercase tracking-widest transition-all rounded-sm"
        >
          Inquire
        </a>
      </div>
    </nav>
  );
}
