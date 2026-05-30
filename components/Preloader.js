export default function Preloader({ progress, isHidden }) {
  return (
    <div 
      id="loader" 
      className={`fixed inset-0 z-[10000] flex flex-col items-center justify-center transition-all duration-1000 ${
        isHidden ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      style={{
        background: 'linear-gradient(180deg, #0a0908 0%, #141210 100%)'
      }}
    >
      <div className="text-center mb-10">
        <div 
          className="font-headline-lg text-primary text-[50px] leading-none mb-2 tracking-tighter" 
          style={{ fontFamily: "var(--font-bodoni-moda), serif" }}
        >
          AURELIAN
        </div>
        <div className="font-label-sm text-white/50 text-[10px] tracking-[0.4em] uppercase">
          Luxury Event Management
        </div>
      </div>
      <div className="w-[200px] h-[1px] bg-white/10 relative overflow-hidden mb-4">
        <div 
          className="absolute left-0 top-0 h-full bg-primary-container transition-all duration-300" 
          style={{ width: `${progress}%` }}
        ></div>
      </div>
      <div className="font-label-sm text-primary-container text-[11px] tracking-widest">
        LOADING {Math.floor(progress)}%
      </div>
    </div>
  );
}
