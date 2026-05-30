'use client';

export default function Hero({ 
  canvasRef, 
  currentFrame, 
  totalFrames, 
  scrollProgress, 
  onDotClick 
}) {
  const TOTAL_FRAMES = 120;
  const SCROLL_SPEED_FACTOR = 16;
  
  // Dynamic height configuration matching standard frames height
  const heightVal = typeof window !== 'undefined' 
    ? (TOTAL_FRAMES * SCROLL_SPEED_FACTOR) + window.innerHeight 
    : 2720;

  // Format frame counter padding
  const formatNumber = (num) => String(num).padStart(3, '0');

  // Interpolate story opacities and visual offsets based on scroll progress
  const getStoryStyles = (index) => {
    let opacity = 0;
    let transform = 'translateY(60px)';
    let hidden = true;

    if (index === 0) {
      if (scrollProgress < 0.35) {
        opacity = 1 - (scrollProgress / 0.35);
        transform = `translateY(-${scrollProgress * 100}px)`;
        hidden = false;
      }
    } else if (index === 1) {
      if (scrollProgress >= 0.35 && scrollProgress < 0.75) {
        const rangeProgress = (scrollProgress - 0.35) / 0.4;
        opacity = Math.sin(rangeProgress * Math.PI);
        transform = `translateY(${(1 - rangeProgress) * 60 - 30}px)`;
        hidden = false;
      }
    } else {
      if (scrollProgress >= 0.75) {
        const rangeProgress = (scrollProgress - 0.75) / 0.25;
        opacity = Math.min(1, rangeProgress * 1.5);
        transform = `translateY(${(1 - rangeProgress) * 60}px)`;
        hidden = false;
      }
    }

    return {
      opacity,
      transform,
      display: hidden ? 'none' : 'block'
    };
  };

  const dots = [
    { frame: 0, label: 'The Beginning', id: 'dot-0' },
    { frame: 40, label: 'Curating Stories', id: 'dot-1' },
    { frame: 80, label: 'Ultimate Grandeur', id: 'dot-2' }
  ];

  return (
    <section className="relative w-full" id="home" style={{ overflow: 'clip', height: `${heightVal}px` }}>
      {/* Sticky Wrap locks layout inside viewport during canvas scroll phase */}
      <div className="sticky top-0 left-0 w-full h-screen z-10" style={{ overflow: 'clip' }}>
        <canvas ref={canvasRef} id="frame-canvas" className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full object-cover"></canvas>
        <div className="absolute inset-0 radial-gradient radial-vignette vignette-overlay bg-[radial-gradient(circle,transparent_20%,rgba(28,27,27,0.4)_70%,rgba(28,27,27,0.85)_100%)] pointer-events-none"></div>

        {/* Story Overlay slides */}
        <div className="absolute inset-0 flex items-center justify-center text-center px-margin-mobile z-20 pointer-events-none">
          
          {/* Slide 1 */}
          <div 
            className="story-content max-w-4xl" 
            style={getStoryStyles(0)}
          >
            <h1 className="font-display-lg text-[40px] md:text-display-lg text-surface-container-lowest mb-6 leading-tight">
              Turning Moments Into Unforgettable Experiences
            </h1>
            <p className="font-body-lg text-body-lg text-surface-container-highest/80 max-w-2xl mx-auto">
              Luxury weddings, exciting celebrations, and professionally managed sports events curated for the most discerning clients.
            </p>
          </div>

          {/* Slide 2 */}
          <div 
            className="story-content max-w-4xl" 
            style={getStoryStyles(1)}
          >
            <h1 className="font-display-lg text-[40px] md:text-display-lg text-surface-container-lowest mb-6 leading-tight">
              Crafted with Perfection &amp; Elegance
            </h1>
            <p className="font-body-lg text-body-lg text-surface-container-highest/80 max-w-2xl mx-auto">
              We curate immersive environments where every color, light, and texture details an extraordinary story.
            </p>
          </div>

          {/* Slide 3 */}
          <div 
            className="story-content max-w-4xl" 
            style={getStoryStyles(2)}
          >
            <h1 className="font-display-lg text-[40px] md:text-display-lg text-surface-container-lowest mb-6 leading-tight">
              Bespoke Curation for Every Occasion
            </h1>
            <p className="font-body-lg text-body-lg text-surface-container-highest/80 max-w-2xl mx-auto">
              From high-society weddings to high-stakes sports championships, we manage the thrill of every detail.
            </p>
          </div>

        </div>

        {/* Scroll Guidelines HUD */}
        <div 
          id="scroll-hint" 
          className={`absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none z-20 transition-opacity duration-500 ${
            scrollProgress > 0.05 ? 'opacity-0' : 'opacity-100'
          }`}
        >
          <span className="font-label-sm text-[10px] tracking-[0.2em] text-surface/60 uppercase">Scroll to Reveal</span>
          <span className="material-symbols-outlined text-surface-container-lowest opacity-50 animate-bounce">
            keyboard_double_arrow_down
          </span>
        </div>

        {/* Left Counters HUD */}
        <div 
          id="frame-counter" 
          className={`absolute bottom-12 left-6 md:left-margin-desktop z-20 flex items-baseline gap-2 font-headline-md text-surface/80 transition-opacity duration-500 ${
            scrollProgress > 0.95 ? 'opacity-0' : 'opacity-100'
          }`}
        >
          <span className="text-[28px] font-bold text-primary-container" id="counter-curr">
            {formatNumber(currentFrame + 1)}
          </span>
          <span className="opacity-30 text-[16px]">/</span>
          <span className="text-[16px]" id="counter-total">
            {formatNumber(totalFrames)}
          </span>
        </div>

        {/* Right Dot indicators */}
        <div 
          id="progress-dots-wrap" 
          className={`fixed right-6 md:right-12 top-1/2 -translate-y-1/2 flex flex-col gap-4 z-40 pointer-events-auto transition-opacity duration-500 ${
            scrollProgress > 0.95 ? 'opacity-0 pointer-events-none' : 'opacity-100'
          }`}
        >
          {dots.map((dot, index) => {
            // Is dot active
            const isActive = 
              (index === 0 && scrollProgress < 0.35) ||
              (index === 1 && scrollProgress >= 0.35 && scrollProgress < 0.75) ||
              (index === 2 && scrollProgress >= 0.75);

            return (
              <div 
                key={dot.id}
                onClick={() => onDotClick(dot.frame)}
                className="dot-item group flex items-center justify-end gap-3 cursor-pointer"
              >
                <span className="font-label-sm text-[10px] tracking-wider text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 select-none">
                  {dot.label}
                </span>
                <div 
                  className={`dot w-2 h-2 rounded-full border border-transparent transition-all duration-300 group-hover:scale-125 ${
                    isActive ? 'bg-primary-container scale-125' : 'bg-white/50'
                  }`}
                ></div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
