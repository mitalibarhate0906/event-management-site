'use client';

import { useState, useEffect, useRef } from 'react';
import Preloader from '../components/Preloader';
import Navigation from '../components/Navigation';
import Hero from '../components/Hero';
import Weddings from '../components/Weddings';
import Celebrations from '../components/Celebrations';
import Sports from '../components/Sports';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

export default function Home() {
  const TOTAL_FRAMES = 120;
  const FRAMES_DIR = 'ezgif-33a1849172064bb4-jpg';
  const SCROLL_SPEED_FACTOR = 16;

  // Reference elements
  const canvasRef = useRef(null);
  const audioRef = useRef(null);
  const cachedImagesRef = useRef([]);
  const frameRenderLoopRef = useRef(null);

  // Linear interpolation trackers (ensures butter-smooth scroll rendering)
  const currentFrameIndexRef = useRef(0);
  const targetFrameIndexRef = useRef(0);
  const currentProgressRef = useRef(0);
  const targetProgressRef = useRef(0);

  // Component States
  const [preloadProgress, setPreloadProgress] = useState(0);
  const [isPreloaderHidden, setIsPreloaderHidden] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [currentFrame, setCurrentFrame] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLightTheme, setIsLightTheme] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [customServices, setCustomServices] = useState([]);
  const [toasts, setToasts] = useState([]);

  // Toast notifier helper
  const showToast = (message, isSuccess = true) => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, isSuccess }]);
    
    // Automatically dismiss toast after 5 seconds
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 5000);
  };

  // Switch Light/Dark Themes
  const toggleTheme = () => {
    const html = document.documentElement;
    const body = document.body;
    
    if (isLightTheme) {
      body.classList.remove('light-theme');
      html.classList.remove('light-theme');
      setIsLightTheme(false);
      localStorage.setItem('theme', 'dark');
    } else {
      body.classList.add('light-theme');
      html.classList.add('light-theme');
      setIsLightTheme(true);
      localStorage.setItem('theme', 'light');
    }
  };

  // Toggle Ambient Audio stream
  const toggleAudio = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio.play()
        .then(() => setIsPlaying(true))
        .catch(() => console.log('Audio playback blocked by browser security guidelines. Click interactions required first.'));
    }
  };

  // Jump to specific frame on dot click
  const handleDotClick = (frame) => {
    const maxScroll = (TOTAL_FRAMES * SCROLL_SPEED_FACTOR);
    const targetScrollY = (frame / TOTAL_FRAMES) * maxScroll;
    window.scrollTo({
      top: targetScrollY,
      behavior: 'smooth'
    });
  };

  // 1. Initial mounting configuration & database fetches
  useEffect(() => {
    // Determine user's cached theme selection
    const savedTheme = localStorage.getItem('theme');
    const body = document.body;
    const html = document.documentElement;
    
    if (savedTheme === 'light') {
      body.classList.add('light-theme');
      html.classList.add('light-theme');
      setIsLightTheme(true);
    } else {
      body.classList.remove('light-theme');
      html.classList.remove('light-theme');
      setIsLightTheme(false);
    }

    // Fetch dynamic event catalogs from database
    const fetchServices = async () => {
      try {
        const res = await fetch('/api/services');
        const data = await res.json();
        if (data.success && data.services) {
          setCustomServices(data.services);
        }
      } catch (err) {
        console.error('Error fetching showcase items:', err);
      }
    };
    fetchServices();
  }, []);

  // 2. Main 3D Canvas Preloading sequence
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const imagesArray = [];
    let loadedCount = 0;
    
    const formatNumber = (num) => String(num).padStart(3, '0');

    // Cinematic 3D camera zoom out drawing calculations
    const drawFrameToCanvas = (img, progressVal) => {
      if (!img || !img.complete) return;
      
      const canvasWidth = window.innerWidth;
      const canvasHeight = window.innerHeight;
      
      canvas.width = canvasWidth;
      canvas.height = canvasHeight;
      
      const imgWidth = img.naturalWidth;
      const imgHeight = img.naturalHeight;
      
      const scale = Math.max(canvasWidth / imgWidth, canvasHeight / imgHeight);
      const zoomFactor = 1.08 - (progressVal * 0.08); 
      
      const drawWidth = imgWidth * scale * zoomFactor;
      const drawHeight = imgHeight * scale * zoomFactor;
      
      const drawX = (canvasWidth - drawWidth) / 2;
      const drawY = (canvasHeight - drawHeight) / 2;
      
      ctx.clearRect(0, 0, canvasWidth, canvasHeight);
      ctx.drawImage(img, drawX, drawY, drawWidth, drawHeight);
    };

    // Load 120 scrolling frames in cache memory
    const preloadAllImages = () => {
      for (let i = 1; i <= TOTAL_FRAMES; i++) {
        const img = new Image();
        img.src = `/${FRAMES_DIR}/ezgif-frame-${formatNumber(i)}.jpg`;
        
        img.onload = () => {
          loadedCount++;
          const percent = (loadedCount / TOTAL_FRAMES) * 100;
          setPreloadProgress(percent);
          
          if (loadedCount === TOTAL_FRAMES) {
            setTimeout(() => {
              setIsPreloaderHidden(true);
              // Draw initial zero frame
              drawFrameToCanvas(imagesArray[0], 0);
            }, 600);
          }
        };

        img.onerror = () => {
          loadedCount++;
          if (loadedCount === TOTAL_FRAMES) {
            setIsPreloaderHidden(true);
          }
        };

        imagesArray.push(img);
      }
      cachedImagesRef.current = imagesArray;
    };

    preloadAllImages();

    // Smooth frame render loop coordinates frame-lerps on tick cycles
    const renderLoop = () => {
      const frameDiff = targetFrameIndexRef.current - currentFrameIndexRef.current;
      const progressDiff = targetProgressRef.current - currentProgressRef.current;
      
      if (Math.abs(frameDiff) > 0.05) {
        currentFrameIndexRef.current += frameDiff * 0.15;
        currentProgressRef.current += progressDiff * 0.15;
        const roundedIndex = Math.round(currentFrameIndexRef.current);
        
        if (imagesArray[roundedIndex]) {
          drawFrameToCanvas(imagesArray[roundedIndex], currentProgressRef.current);
          setCurrentFrame(roundedIndex);
        }
      } else {
        currentFrameIndexRef.current = targetFrameIndexRef.current;
        currentProgressRef.current = targetProgressRef.current;
        const roundedIndex = Math.round(currentFrameIndexRef.current);
        if (imagesArray[roundedIndex]) {
          drawFrameToCanvas(imagesArray[roundedIndex], currentProgressRef.current);
          setCurrentFrame(roundedIndex);
        }
      }
      
      frameRenderLoopRef.current = requestAnimationFrame(renderLoop);
    };

    frameRenderLoopRef.current = requestAnimationFrame(renderLoop);

    // Resize binding
    const handleResize = () => {
      const indexToDraw = Math.round(currentFrameIndexRef.current);
      if (imagesArray[indexToDraw]) {
        drawFrameToCanvas(imagesArray[indexToDraw], currentProgressRef.current);
      }
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(frameRenderLoopRef.current);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // 3. Scroll listener orchestrating HUD tracking, parallax offsets & highlights
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const homeSection = document.getElementById('home');
      if (!homeSection) return;

      const maxScroll = homeSection.scrollHeight - window.innerHeight;
      
      // Calculate scroll progress relative to home height
      const targetProgressVal = Math.max(0, Math.min(1, scrollY / maxScroll));
      targetProgressRef.current = targetProgressVal;
      targetFrameIndexRef.current = Math.min(TOTAL_FRAMES - 1, Math.floor(targetProgressVal * TOTAL_FRAMES));
      setScrollProgress(targetProgressVal);

      // Nav style transition
      if (scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      // Parallax backgrounds calculations
      const parallaxElements = document.querySelectorAll('.parallax-bg');
      parallaxElements.forEach((el) => {
        const speed = el.getAttribute('data-parallax-speed') || 0.1;
        const offset = scrollY * speed;
        el.style.setProperty('--parallax-offset', `${offset}px`);
      });

      // Highlight active navigation links on viewport scroll
      const sectionsList = ['home', 'weddings', 'parties', 'sports', 'contact'];
      let currentActive = 'home';
      
      sectionsList.forEach((secId) => {
        const sec = document.getElementById(secId);
        if (sec) {
          const top = sec.offsetTop - 150;
          const height = sec.offsetHeight;
          if (scrollY >= top && scrollY < top + height) {
            currentActive = secId;
          }
        }
      });
      setActiveSection(currentActive);

      // Active Section Reveal animations
      const observers = document.querySelectorAll('.section-observer');
      observers.forEach((el) => {
        const top = el.getBoundingClientRect().top;
        if (top < window.innerHeight - 100) {
          el.classList.add('active');
        }
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    // Trigger initial calculation
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* 3D Monogram Preloader */}
      <Preloader progress={preloadProgress} isHidden={isPreloaderHidden} />

      {/* Main Sound element */}
      <audio ref={audioRef} id="ambient-audio" loop preload="auto">
        <source src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" type="audio/mp3" />
      </audio>

      {/* Luxury Navigation Header */}
      <Navigation 
        activeSection={activeSection}
        isPlaying={isPlaying}
        toggleAudio={toggleAudio}
        isLightTheme={isLightTheme}
        toggleTheme={toggleTheme}
        scrolled={scrolled}
      />

      <main className="relative bg-background text-on-background min-h-screen">
        {/* Dynamic Canvas Story Hero */}
        <Hero 
          canvasRef={canvasRef}
          currentFrame={currentFrame}
          totalFrames={TOTAL_FRAMES}
          scrollProgress={scrollProgress}
          onDotClick={handleDotClick}
        />

        {/* Weddings portfolio section */}
        <Weddings />

        {/* Celebrations catalog list */}
        <Celebrations customServices={customServices} />

        {/* Sports Championship bento section */}
        <Sports />

        {/* Client Inquiry form section */}
        <Contact showToast={showToast} />

        {/* Brand Footer */}
        <Footer />
      </main>

      {/* Floating glassmorphic toast notification array */}
      <div id="toast-container" className="fixed bottom-8 right-8 z-50 flex flex-col gap-4 max-w-sm w-full px-4 md:px-0">
        {toasts.map((toast) => (
          <div 
            key={toast.id}
            className={`glass-card p-6 rounded-xl border shadow-2xl transition-all duration-500 flex items-start gap-4 border-[#d4af37]/30`}
          >
            <span className={`material-symbols-outlined text-[24px] ${toast.isSuccess ? 'text-primary' : 'text-red-500'}`}>
              {toast.isSuccess ? 'check_circle' : 'error'}
            </span>
            <div className="flex-1">
              <p className={`font-label-sm text-[10px] uppercase tracking-wider ${toast.isSuccess ? 'text-primary' : 'text-red-500'} font-bold mb-1`}>
                {toast.isSuccess ? 'Aurelian Concierge' : 'Notice'}
              </p>
              <p className="font-body-md text-[13px] text-on-surface-variant">{toast.message}</p>
            </div>
            <button 
              onClick={() => setToasts((prev) => prev.filter((t) => t.id !== toast.id))} 
              className="text-on-surface-variant/40 hover:text-on-surface-variant transition-colors"
            >
              <span className="material-symbols-outlined text-[16px]">close</span>
            </button>
          </div>
        ))}
      </div>
    </>
  );
}
