import React, { useState, useEffect, useCallback, useRef } from 'react';
import { 
  ArrowLeft, 
  ArrowRight, 
  Laptop, 
  Smartphone, 
  Palette, 
  Cpu, 
  Sparkles, 
  X, 
  Check, 
  ThumbsUp, 
  Mail, 
  User, 
  Layers, 
  CheckCircle, 
  MessageSquare,
  Flame,
  ArrowRightCircle
} from 'lucide-react';

const IMAGES = [
  { src: 'https://fifth-gentle-45902158.figma.site/_components/v2/4de492f6d9cf8244ad5293233e5c6f52407d42fc/1.02464a56.png', bg: '#F4845F', panel: '#F79B7F' },
  { src: 'https://fifth-gentle-45902158.figma.site/_components/v2/4de492f6d9cf8244ad5293233e5c6f52407d42fc/2.b977faab.png', bg: '#6BBF7A', panel: '#85CC92' },
  { src: 'https://fifth-gentle-45902158.figma.site/_components/v2/4de492f6d9cf8244ad5293233e5c6f52407d42fc/3.4df853b4.png', bg: '#E882B4', panel: '#ED9DC4' },
  { src: 'https://fifth-gentle-45902158.figma.site/_components/v2/4de492f6d9cf8244ad5293233e5c6f52407d42fc/4.4457fbce.png', bg: '#6EB5FF', panel: '#8DC4FF' },
];

const STRATEGIES = [
  {
    title: 'WEBSITE DEVELOPMENT',
    category: 'NEXAMIND CORESITE',
    icon: Laptop,
    badge: 'SUPER-CHARGED WEB APPS',
    description: 'We code customized, lightning-fast desktop & mobile web ecosystems. Engineered using modern frameworks like React, Vite, and Cloud backend servers. We turn complex visual concepts into seamless digital architectures.',
    giantLetters: 'WEB CORE',
    stats: { speed: '99%', seo: '100%', secure: 'SSH/SSL' }
  },
  {
    title: 'APP DEVELOPMENT',
    category: 'NEXAMIND APPSTUDIO',
    icon: Smartphone,
    badge: 'FLUID NATIVE MOBILE APPS',
    description: 'Bespoke mobile software development for iOS and Android. Built with reactive UI/UX components, native hardware optimization, and smart local persistence models to scale your product to millions.',
    giantLetters: 'APP PLAT',
    stats: { speed: '98%', cross: 'React Native', architecture: 'Clean API' }
  },
  {
    title: 'UI/UX DESIGN STUDIO',
    category: 'NEXAMIND LAB',
    icon: Palette,
    badge: 'USER-CENTRIC INTERACTIVE SYSTEMS',
    description: 'Tailored pixel-perfect prototypes, scalable modern design systems, and responsive layouts. Every visual asset and flow is modeled beautifully to secure high user engagement and exceptional conversion rates.',
    giantLetters: 'UIUX LAB',
    stats: { satisfaction: '100%', platforms: 'Figma to Dev', rhythm: 'Perfect' }
  },
  {
    title: 'AI & CLOUD INTEGRATION',
    category: 'NEXAMIND INTELLIGENCE',
    icon: Cpu,
    badge: 'INTELLIGENT GEN-AI WORKFLOWS',
    description: 'Supercharge your systems with modern Artificial Intelligence capability, server-side Gemini API connectors, automatic agent workflows, serverless databases, and powerful metadata intelligence pipelines.',
    giantLetters: 'AI CLOUD',
    stats: { model: 'Gemini 2.5', deployment: 'Cloud Run', latency: '< 100ms' }
  }
];

export default function App() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [isMobile, setIsMobile] = useState(typeof window !== 'undefined' ? window.innerWidth < 640 : false);

  // Discovery Interactive Form state values
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [formStep, setFormStep] = useState(0); // 0: Name, 1: Email, 2: Project, 3: Budget Details, 4: Review, 5: Submitted Success
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: 'Website Development',
    details: '',
  });

  // Animation values for character interaction
  const [characterReaction, setCharacterReaction] = useState<'idle' | 'listening' | 'happy' | 'thumbsup'>('idle');

  // References for drag & swipe interactions
  const startXRef = useRef<number | null>(null);
  const dragThreshold = 55;
  const lastWheelTime = useRef<number>(0);

  // Preload images on mount
  useEffect(() => {
    IMAGES.forEach((item) => {
      const img = new Image();
      img.src = item.src;
    });
  }, []);

  // Window resize handler
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 640);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Main Carousel Nav controls with 650ms transitions
  const navigate = useCallback((direction: 'next' | 'prev') => {
    if (isAnimating || isFormOpen) return;
    setIsAnimating(true);
    setActiveIndex((prev) => (direction === 'next' ? (prev + 1) % 4 : (prev + 3) % 4));
    
    setTimeout(() => {
      setIsAnimating(false);
    }, 650);
  }, [isAnimating, isFormOpen]);

  // Direct carousel indexes jump
  const jumpToSlide = useCallback((index: number) => {
    if (isAnimating || index === activeIndex || isFormOpen) return;
    setIsAnimating(true);
    setActiveIndex(index);
    setTimeout(() => {
      setIsAnimating(false);
    }, 650);
  }, [activeIndex, isAnimating, isFormOpen]);

  // Wheel interaction logic for carousel
  const handleWheel = (e: React.WheelEvent) => {
    if (isFormOpen) return;
    const now = Date.now();
    if (now - lastWheelTime.current < 750) return;

    if (Math.abs(e.deltaX) > 15 || Math.abs(e.deltaY) > 15) {
      if (e.deltaY > 0 || e.deltaX > 0) {
        navigate('next');
        lastWheelTime.current = now;
      } else {
        navigate('prev');
        lastWheelTime.current = now;
      }
    }
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    if (isFormOpen) return;
    startXRef.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (isFormOpen || startXRef.current === null) return;
    const endX = e.changedTouches[0].clientX;
    const diffX = startXRef.current - endX;

    if (Math.abs(diffX) > dragThreshold) {
      if (diffX > 0) {
        navigate('next');
      } else {
        navigate('prev');
      }
    }
    startXRef.current = null;
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    if (isFormOpen) return;
    startXRef.current = e.clientX;
  };

  const handleMouseUp = (e: React.MouseEvent) => {
    if (isFormOpen || startXRef.current === null) return;
    const endX = e.clientX;
    const diffX = startXRef.current - endX;

    if (Math.abs(diffX) > dragThreshold) {
      if (diffX > 0) {
        navigate('next');
      } else {
        navigate('prev');
      }
    }
    startXRef.current = null;
  };

  // Keyboard controls
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isFormOpen) return;
      if (e.key === 'ArrowLeft') {
        navigate('prev');
      } else if (e.key === 'ArrowRight') {
        navigate('next');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [navigate, isFormOpen]);

  // Open Discovery interactive form and reset step indices
  const openDiscoveryForm = () => {
    setIsFormOpen(true);
    setFormStep(0);
    setCharacterReaction('idle');
  };

  const closeDiscoveryForm = () => {
    setIsFormOpen(false);
  };

  // Move forward through the customized onboarding form step and trigger character changes
  const nextFormStep = () => {
    if (formStep === 0 && !formData.name.trim()) return;
    if (formStep === 1 && !formData.email.trim()) return;
    if (formStep === 3 && !formData.details.trim()) return;

    if (formStep < 4) {
      setFormStep((prev) => prev + 1);
      // Trigger dynamic funny micro-actions per step to entertain user
      setCharacterReaction('listening');
      setTimeout(() => setCharacterReaction('idle'), 500);
    } else if (formStep === 4) {
      // Review step completed -> submit state triggers the THUMBS UP pose!
      setFormStep(5);
      setCharacterReaction('thumbsup');
    }
  };

  const prevFormStep = () => {
    if (formStep > 0) {
      setFormStep((prev) => prev - 1);
    }
  };

  // Handle typing inputs and trigger playful listening posture to active hero
  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setCharacterReaction('listening');
  };

  // Compute the active focused character index for the interactive form
  const getFormActiveIndex = () => {
    if (formStep === 0) return 0;
    if (formStep === 1) return 1;
    if (formStep === 2 || formStep >= 4) {
      if (formData.projectType === 'Website Development') return 0;
      if (formData.projectType === 'App Development') return 1;
      if (formData.projectType === 'UI/UX Design Studio') return 2;
      return 3;
    }
    if (formStep === 3) return 3;
    return 0;
  };

  const getFormCharRoleStyle = (index: number) => {
    const activeIdx = getFormActiveIndex();
    const diff = (index - activeIdx + 4) % 4;
    
    switch (diff) {
      case 0: // Active Center Character in the form stage
        return {
          transform: `translateX(-50%) scale(${isMobile ? 1.15 : 1.3})`,
          zIndex: 35,
          opacity: 1,
          left: '50%',
          filter: 'blur(0px) drop-shadow(0 25px 40px rgba(0, 0, 0, 0.45))',
        };
      case 1: // Shifted Right
        return {
          transform: 'translateX(-50%) scale(0.78)',
          zIndex: 15,
          opacity: 0.35,
          left: '84%',
          filter: 'blur(1.5px) drop-shadow(0 10px 15px rgba(0,0,0,0.2))',
        };
      case 3: // Shifted Left
        return {
          transform: 'translateX(-50%) scale(0.78)',
          zIndex: 15,
          opacity: 0.35,
          left: '16%',
          filter: 'blur(1.5px) drop-shadow(0 10px 15px rgba(0,0,0,0.2))',
        };
      case 2: // Back hidden
      default:
        return {
          transform: 'translateX(-50%) scale(0.55)',
          zIndex: 5,
          opacity: 0.08,
          left: '50%',
          filter: 'blur(3px) drop-shadow(0 5px 10px rgba(0,0,0,0.15))',
        };
    }
  };

  // Derive per-role styling based on the active index and mobile format
  const getRoleStyle = (index: number) => {
    let role: 'center' | 'left' | 'right' | 'back' = 'back';
    if (index === activeIndex) {
      role = 'center';
    } else if (index === (activeIndex + 3) % 4) {
      role = 'left';
    } else if (index === (activeIndex + 1) % 4) {
      role = 'right';
    }

    switch (role) {
      case 'center':
        return {
          role,
          style: {
            transform: `translateX(-50%) scale(${isMobile ? 1.35 : 1.75})`,
            filter: 'blur(0px) drop-shadow(0 30px 45px rgba(0, 0, 0, 0.55))',
            opacity: 1,
            zIndex: 30,
            left: '50%',
            height: isMobile ? '58%' : '88%',
            bottom: isMobile ? '18%' : '0px',
          },
        };
      case 'left':
        return {
          role,
          style: {
            transform: 'translateX(-50%) scale(1.0)',
            filter: 'blur(1.5px) drop-shadow(0 15px 25px rgba(0, 0, 0, 0.3))',
            opacity: 0.55,
            zIndex: 15,
            left: isMobile ? '15%' : '26%',
            height: isMobile ? '35%' : '52%',
            bottom: isMobile ? '26%' : '8%',
          },
        };
      case 'right':
        return {
          role,
          style: {
            transform: 'translateX(-50%) scale(1.0)',
            filter: 'blur(1.5px) drop-shadow(0 15px 25px rgba(0, 0, 0, 0.3))',
            opacity: 0.55,
            zIndex: 15,
            left: isMobile ? '85%' : '74%',
            height: isMobile ? '35%' : '52%',
            bottom: isMobile ? '26%' : '8%',
          },
        };
      case 'back':
      default:
        return {
          role,
          style: {
            transform: 'translateX(-50%) scale(0.65)',
            filter: 'blur(5px) drop-shadow(0 8px 15px rgba(0, 0, 0, 0.15))',
            opacity: 0.25,
            zIndex: 5,
            left: '50%',
            height: isMobile ? '22%' : '38%',
            bottom: isMobile ? '38%' : '22%',
          },
        };
    }
  };

  const activeService = STRATEGIES[activeIndex];
  const ActiveServiceIcon = activeService.icon;

  return (
    <div
      id="nexamind-root"
      style={{
        backgroundColor: IMAGES[activeIndex].bg,
        transition: 'background-color 650ms cubic-bezier(0.4, 0, 0.2, 1)',
        fontFamily: "'Inter', sans-serif",
      }}
      className="relative w-full overflow-hidden select-none"
      onWheel={handleWheel}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
    >
      <div id="nexamind-viewport" className="relative w-full h-[100vh] overflow-hidden">
        {/* 1. Grain overlay (zIndex 50) */}
        <div
          id="grain-overlay"
          className="absolute inset-0 pointer-events-none opacity-40 animate-pulse"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.08'/%3E%3C/svg%3E")`,
            backgroundSize: '200px 200px',
            backgroundRepeat: 'repeat',
            zIndex: 50,
          }}
        />

        {/* 2. Giant background ghost text (Dynamically matches active index, font Anton, zIndex 2, top 18%) */}
        <div
          key={`ghost-${activeIndex}`}
          id="giant-ghost-heading"
          className="absolute inset-x-0 flex items-center justify-center pointer-events-none select-none font-anton uppercase text-white animate-enter-bg-text"
          style={{
            zIndex: 2,
            top: '18%',
            fontSize: 'clamp(70px, 18vw, 240px)',
            fontWeight: 900,
            lineHeight: 1,
            letterSpacing: '-0.02em',
            whiteSpace: 'nowrap',
          }}
        >
          {activeService.giantLetters}
        </div>

        {/* 3. Navigation Header: Top Brand Label + Interactive Service Tabs (zIndex 60) */}
        <header id="header-bar" className="absolute top-6 left-4 sm:left-8 right-4 sm:right-8 flex justify-between items-center" style={{ zIndex: 60 }}>
          {/* Logo */}
          <div
            id="brand-header"
            onClick={() => jumpToSlide(0)}
            className="cursor-pointer flex items-center gap-2.5 active:scale-95 transition-transform"
            style={{ opacity: 0.95 }}
          >
            {/* NexaMind High Fidelity Cyborg Head Icon */}
            <svg
              className="w-8 h-8 sm:w-10 sm:h-10 text-white fill-none drop-shadow-[0_2px_12px_rgba(239,68,68,0.45)]"
              viewBox="0 0 100 100"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle cx="50" cy="50" r="42" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
              <path
                d="M48 30 C58 24, 76 28, 76 46 C76 60, 68 72, 54 75"
                stroke="#EF4444"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              <path
                d="M52 38 T68 44 T64 58 T54 66"
                stroke="#F43F5E"
                strokeWidth="2"
                strokeLinecap="round"
                strokeDasharray="2 3"
              />
              <line x1="56" y1="46" x2="68" y2="46" stroke="#EF4444" strokeWidth="2" />
              <line x1="60" y1="54" x2="72" y2="54" stroke="#F43F5E" strokeWidth="2" />
              <circle cx="56" cy="46" r="2.5" fill="#FFFFFF" />
              <circle cx="68" cy="46" r="2" fill="#E11D48" />
              <circle cx="72" cy="54" r="2" fill="#FFFFFF" />
              <circle cx="64" cy="58" r="2" fill="#EF4444" />
              <circle cx="54" cy="66" r="2.5" fill="#EF4444" />
              <path
                d="M46 26 C32 26, 26 38, 26 48 C26 58, 32 74, 46 74"
                stroke="#FFFFFF"
                strokeWidth="4.5"
                strokeLinecap="round"
              />
              <path
                d="M38 42 C36 42, 34 46, 36 50 C38 54, 42 54, 44 48"
                stroke="#FFFFFF"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
              <circle cx="44" cy="40" r="1.5" fill="#EF4444" />
            </svg>

            <div className="flex flex-col justify-center leading-none">
              <div className="flex items-baseline font-bold tracking-tight">
                <span className="text-[#EF4444] font-extrabold text-base sm:text-lg tracking-wide select-none flex items-baseline">
                  nexa
                  <span className="relative inline-block text-emerald-400 font-extrabold text-xs sm:text-sm ml-[0.5px] mr-[1.5px]">
                    a
                    <span className="absolute -top-[1px] right-0 w-[5px] h-[5px] bg-[#EF4444] rounded-full rotate-45" />
                  </span>
                </span>
                <span className="text-white/95 font-medium text-base sm:text-lg select-none">
                  mind
                  <span className="text-[#EF4444] font-extrabold font-sans">.</span>
                </span>
              </div>
              <span className="text-[7px] sm:text-[8px] uppercase tracking-[0.2em] text-white/40 font-medium font-sans mt-0.5">
                WEBSITE DEVELOPMENT
              </span>
            </div>
          </div>

          {/* Interactive Navigation Tabs */}
          <nav className="hidden md:flex items-center gap-6 text-xs font-semibold text-white/70">
            {STRATEGIES.map((item, idx) => {
              const IconComponent = item.icon;
              return (
                <button
                  key={idx}
                  id={`nav-tab-${idx}`}
                  onClick={() => jumpToSlide(idx)}
                  className={`flex items-center gap-1.5 uppercase tracking-widest cursor-pointer py-1 px-3 rounded-full transition-all duration-300 hover:text-white ${
                    idx === activeIndex
                      ? 'bg-white/15 text-white shadow-sm border border-white/20'
                      : 'border border-transparent hover:bg-white/5'
                  }`}
                >
                  <IconComponent className="w-3.5 h-3.5" />
                  <span>{idx === 0 ? 'Web' : idx === 1 ? 'App' : idx === 2 ? 'UX Studio' : 'AI Unit'}</span>
                </button>
              );
            })}
          </nav>
        </header>

        {/* Dynamic slide progress index counter */}
        <div
          id="slide-progress-count"
          className="absolute top-20 left-4 sm:left-8 flex items-center gap-4 text-white/50 text-xs font-mono font-medium"
          style={{ zIndex: 60 }}
        >
          <span className="text-white text-sm font-semibold">0{activeIndex + 1}</span>
          <div className="w-16 h-[2px] bg-white/20 relative rounded-full">
            <div
              className="absolute left-0 top-0 h-full bg-white transition-all duration-650 ease-out"
              style={{ width: `${((activeIndex + 1) / 4) * 100}%` }}
            />
          </div>
          <span>04</span>
        </div>

        {/* 4. Carousel figurines (zIndex 3) */}
        <div id="carousel-container" className="absolute inset-0" style={{ zIndex: 3 }}>
          {IMAGES.map((item, i) => {
            const { role, style: roleStyles } = getRoleStyle(i);

            return (
              <div
                key={i}
                id={`carousel-item-${i}`}
                style={{
                  position: 'absolute',
                  aspectRatio: '0.6 / 1',
                  backgroundColor: 'transparent',
                  transition: 'transform 650ms cubic-bezier(0.4, 0, 0.2, 1), filter 650ms cubic-bezier(0.4, 0, 0.2, 1), opacity 650ms cubic-bezier(0.4, 0, 0.2, 1), left 650ms cubic-bezier(0.4, 0, 0.2, 1), bottom 650ms cubic-bezier(0.4, 0, 0.2, 1), height 650ms cubic-bezier(0.4, 0, 0.2, 1)',
                  willChange: 'transform, filter, opacity, left, bottom, height',
                  ...roleStyles,
                }}
                className={`select-none flex flex-col justify-end p-2 sm:p-4 cursor-grab active:cursor-grabbing transition-shadow`}
                onClick={() => {
                  if (role === 'left') navigate('prev');
                  if (role === 'right') navigate('next');
                }}
              >
                <img
                  src={item.src}
                  alt={STRATEGIES[i].title}
                  className="w-full h-full object-contain object-bottom select-none pointer-events-none"
                  draggable={false}
                  referrerPolicy="no-referrer"
                />
              </div>
            );
          })}
        </div>

        {/* 5. Bottom-left text + nav buttons (zIndex 60) */}
        <div
          key={`detail-panel-${activeIndex}`}
          id="controls-panel"
          className="absolute bottom-6 left-4 sm:bottom-10 sm:left-8 flex flex-col items-start select-none animate-enter-text"
          style={{ zIndex: 60, maxWidth: '280px' }}
        >
          {/* Service Category Badge */}
          <div className="flex items-center gap-2 bg-white/10 border border-white/20 text-white font-mono text-[8px] sm:text-[9px] px-2.5 py-1 rounded-full mb-3 tracking-widest uppercase shadow-sm">
            <ActiveServiceIcon className="w-3 h-3 text-white/90 animate-pulse" />
            <span>{activeService.badge}</span>
          </div>

          {/* Service Title */}
          <h2 className="font-sans font-extrabold uppercase tracking-wide text-white text-lg sm:text-xl md:text-2xl mb-1.5" style={{ letterSpacing: '0.01em', opacity: 0.98 }}>
            {activeService.title}
          </h2>

          <p className="font-sans text-[11px] sm:text-xs text-white/80 mb-3 sm:mb-4" style={{ lineHeight: 1.6 }}>
            {activeService.description}
          </p>

          {/* Active stats display block based on department */}
          <div className="flex gap-4 mb-4 text-[9px] sm:text-[10px] font-mono bg-white/5 border border-white/10 rounded-xl p-2 sm:p-2.5 w-full">
            {Object.entries(activeService.stats).map(([k, v]) => (
              <div key={k} className="flex-1 flex flex-col">
                <span className="text-white/40 uppercase text-[8px] tracking-wider font-sans">{k}</span>
                <span className="font-semibold text-white/95 mt-0.5">{v}</span>
              </div>
            ))}
          </div>

          <div className="flex gap-3">
            <button
              id="prev-btn"
              onClick={() => navigate('prev')}
              disabled={isAnimating}
              className="flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-full border-2 border-white/60 text-white cursor-pointer transition-all duration-150 hover:scale-108 hover:border-white hover:bg-white/12 active:scale-95 focus:outline-none"
              aria-label="Previous service"
            >
              <ArrowLeft size={18} strokeWidth={2.25} />
            </button>
            <button
              id="next-btn"
              onClick={() => navigate('next')}
              disabled={isAnimating}
              className="flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-full border-2 border-white/60 text-white cursor-pointer transition-all duration-150 hover:scale-108 hover:border-white hover:bg-white/12 active:scale-95 focus:outline-none"
              aria-label="Next service"
            >
              <ArrowRight size={18} strokeWidth={2.25} />
            </button>
          </div>
        </div>

        {/* 6. Bottom-right link "DISCOVER IT" (zIndex 60) */}
        <button
          id="discover-link-btn"
          onClick={openDiscoveryForm}
          className="absolute bottom-6 right-4 sm:bottom-20 sm:right-10 flex items-center gap-2 sm:gap-4 font-anton text-white uppercase no-underline transition-all duration-200 cursor-pointer border-none bg-transparent active:scale-95 focus:outline-none"
          style={{
            zIndex: 60,
            fontSize: 'clamp(20px, 4vw, 56px)',
            fontWeight: 400,
            opacity: 0.95,
            letterSpacing: '-0.02em',
            lineHeight: 1,
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.opacity = '1';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.opacity = '0.95';
          }}
        >
          <span>DISCOVER IT</span>
          <ArrowRight className="w-5 h-5 sm:w-8 sm:h-8 hover:translate-x-1.5 transition-transform" strokeWidth={2.25} />
        </button>

        {/* ==================== INTERACTIVE FORM OVERLAY ("DISCOVER IT") ==================== */}
        {isFormOpen && (
          <div
            id="discover-form-overlay"
            className="absolute inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 md:p-10 backdrop-blur-2xl bg-slate-950/70 transition-all duration-500 ease-out"
          >
            {/* Split Screen Master Layout */}
            <div
              id="form-modal-card"
              className="relative w-full max-w-5xl h-full max-h-[85vh] sm:max-h-[80vh] rounded-3xl overflow-y-auto md:overflow-hidden shadow-2xl border border-white/15 bg-slate-900 flex flex-col md:flex-row transition-transform duration-500 scale-100"
            >
              {/* Close Button on Top Right */}
              <button
                id="close-form-btn"
                onClick={closeDiscoveryForm}
                className="absolute top-4 right-4 z-50 p-2 rounded-full bg-black/40 border border-white/10 text-white hover:bg-red-500/80 active:scale-95 cursor-pointer transition-colors"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>

              {/* LEFT SIDE: Dynamic Interactive Step Form (6 Cols on desktop) */}
              <div className="flex-1 p-6 sm:p-8 md:p-12 flex flex-col justify-between overflow-y-visible md:overflow-y-auto bg-gradient-to-br from-slate-900 to-slate-950 text-white border-b md:border-b-0 md:border-r border-white/5">
                
                {/* Progress Header */}
                <div className="mb-6">
                  <div className="flex items-center gap-2 mb-2 text-[#EF4444] text-[10px] font-mono tracking-widest uppercase font-semibold">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>NEXAMIND BRIEF CONCIERGE</span>
                  </div>
                  <h3 className="font-sans text-lg font-bold">Launch Your Creative Venture</h3>
                  
                  {/* Process Dots */}
                  <div className="flex gap-2 mt-4">
                    {[0, 1, 2, 3, 4, 5].map((stepIdx) => (
                      <div
                        key={stepIdx}
                        className={`h-1.5 rounded-full transition-all duration-300 ${
                          formStep === stepIdx
                            ? 'w-8 bg-[#EF4444]'
                            : stepIdx < formStep
                            ? 'w-3 bg-emerald-500'
                            : 'w-2 bg-white/20'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                {/* Main Dynamic Step Area */}
                <div className="my-auto py-4">
                  {formStep === 0 && (
                    <div id="step-0-markup" className="animate-enter-text">
                      <label className="block text-white/55 text-xs font-mono uppercase tracking-wider mb-2">01 / Say Hello</label>
                      <h4 className="text-xl sm:text-2xl font-extrabold mb-4 font-sans tracking-tight">What shall we call you?</h4>
                      <p className="text-white/70 text-xs sm:text-sm mb-5 leading-normal">Let's initialize our connection. Type your personal or company name.</p>
                      
                      <div className="relative">
                        <User className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/40 w-5 h-5" />
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => handleInputChange('name', e.target.value)}
                          placeholder="Your Name / Organization"
                          className="w-full bg-white/5 border border-white/10 rounded-2xl py-3.5 pl-11 pr-4 text-white text-sm placeholder-white/30 focus:outline-none focus:border-[#EF4444] focus:ring-1 focus:ring-[#EF4444] transition-all"
                        />
                      </div>
                      {!formData.name.trim() && (
                        <p className="text-amber-400 text-[11px] mt-2 font-mono">⚠️ Fill this field to mobilize next character hero</p>
                      )}
                    </div>
                  )}

                  {formStep === 1 && (
                    <div id="step-1-markup" className="animate-enter-text">
                      <label className="block text-white/55 text-xs font-mono uppercase tracking-wider mb-2">02 / Address</label>
                      <h4 className="text-xl sm:text-2xl font-extrabold mb-4 font-sans tracking-tight">Where should we secure you?</h4>
                      <p className="text-white/70 text-xs sm:text-sm mb-5 leading-normal">Enter your email address so our primary engineers can dispatch custom draft prototypes.</p>
                      
                      <div className="relative">
                        <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/40 w-5 h-5" />
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => handleInputChange('email', e.target.value)}
                          placeholder="you@domain.com"
                          className="w-full bg-white/5 border border-white/10 rounded-2xl py-3.5 pl-11 pr-4 text-white text-sm placeholder-white/30 focus:outline-none focus:border-[#EF4444] focus:ring-1 focus:ring-[#EF4444] transition-all"
                        />
                      </div>
                      {!formData.email.trim() && (
                        <p className="text-amber-400 text-[11px] mt-2 font-mono">⚠️ Email endpoint coordinates required</p>
                      )}
                    </div>
                  )}

                  {formStep === 2 && (
                    <div id="step-2-markup" className="animate-enter-text">
                      <label className="block text-white/55 text-xs font-mono uppercase tracking-wider mb-2">03 / Project Genre</label>
                      <h4 className="text-xl sm:text-2xl font-extrabold mb-3 font-sans tracking-tight">Select your engineering target:</h4>
                      <div className="grid grid-cols-2 gap-3 mt-4">
                        {[
                          { title: 'Website Development', icon: Laptop },
                          { title: 'App Development', icon: Smartphone },
                          { title: 'UI/UX Design Studio', icon: Palette },
                          { title: 'AI & Cloud Integration', icon: Cpu },
                        ].map((proj) => {
                          const ItemIcon = proj.icon;
                          const isSelected = formData.projectType === proj.title;
                          return (
                            <button
                              key={proj.title}
                              onClick={() => handleInputChange('projectType', proj.title)}
                              className={`flex flex-col items-center justify-center p-4 rounded-2xl border transition-all text-center cursor-pointer ${
                                isSelected
                                  ? 'bg-[#EF4444] border-white/30 text-white shadow-lg shadow-[#EF4444]/20 scale-102'
                                  : 'bg-white/5 border-white/10 text-white/80 hover:bg-white/10'
                              }`}
                            >
                              <ItemIcon className="w-6 h-6 mb-2" />
                              <span className="text-xs font-bold leading-tight uppercase font-sans">{proj.title}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {formStep === 3 && (
                    <div id="step-3-markup" className="animate-enter-text">
                      <label className="block text-white/55 text-xs font-mono uppercase tracking-wider mb-2">04 / Specifications</label>
                      <h4 className="text-xl sm:text-2xl font-extrabold mb-3 font-sans tracking-tight">Tell us the master plan:</h4>
                      <p className="text-white/70 text-xs sm:text-sm mb-4 leading-normal">Summarize what features are needed. This immediately adapts the backend logic.</p>
                      
                      <div className="relative">
                        <MessageSquare className="absolute left-3.5 top-4.5 text-white/40 w-5 h-5" />
                        <textarea
                          required
                          rows={4}
                          value={formData.details}
                          onChange={(e) => handleInputChange('details', e.target.value)}
                          placeholder="Describe the app or web feature in Tamil or English..."
                          className="w-full bg-white/5 border border-white/10 rounded-2xl py-3.5 pl-11 pr-4 text-white text-sm placeholder-white/30 focus:outline-none focus:border-[#EF4444] focus:ring-1 focus:ring-[#EF4444] transition-all"
                        />
                      </div>
                      {!formData.details.trim() && (
                        <p className="text-amber-400 text-[11px] mt-2 font-mono">⚠️ Share some concepts for the hero character to analyze</p>
                      )}
                    </div>
                  )}

                  {formStep === 4 && (
                    <div id="step-4-markup" className="animate-enter-text">
                      <label className="block text-white/55 text-xs font-mono uppercase tracking-wider mb-2">05 / Ready for Launch</label>
                      <h4 className="text-xl sm:text-2xl font-extrabold mb-4 font-sans text-emerald-400 tracking-tight">Verify Your Config:</h4>
                      
                      {/* Summary Panel */}
                      <div className="bg-white/5 border border-white/10 rounded-2xl p-4 space-y-3.5 text-xs sm:text-sm">
                        <div className="flex justify-between items-baseline border-b border-white/5 pb-2">
                          <span className="text-white/40 uppercase text-[10px] font-mono">Entrepreneur</span>
                          <span className="font-bold text-white uppercase">{formData.name}</span>
                        </div>
                        <div className="flex justify-between items-baseline border-b border-white/5 pb-2">
                          <span className="text-white/40 uppercase text-[10px] font-mono">Email Terminal</span>
                          <span className="text-emerald-300 font-mono select-all">{formData.email}</span>
                        </div>
                        <div className="flex justify-between items-baseline border-b border-white/5 pb-2">
                          <span className="text-white/40 uppercase text-[10px] font-mono">Selected Venture</span>
                          <span className="font-bold text-[#EF4444] uppercase font-sans">{formData.projectType}</span>
                        </div>
                        <div className="flex flex-col gap-1">
                          <span className="text-white/40 uppercase text-[10px] font-mono">Description / Notes</span>
                          <p className="text-white/90 line-clamp-2 md:line-clamp-3 bg-black/20 p-2.5 rounded-lg text-xs leading-relaxed italic">{formData.details}</p>
                        </div>
                      </div>
                      <p className="text-emerald-400/90 text-xs mt-4 flex items-center gap-1.5 font-mono">
                        <Flame className="w-4 h-4 animate-bounce text-amber-400" />
                        <span>Character is fully happy with your details! Ready to submit?</span>
                      </p>
                    </div>
                  )}

                  {formStep === 5 && (
                    <div id="step-5-success-markup" className="animate-enter-text text-center py-6">
                      <div className="w-16 h-16 bg-emerald-500/10 border-2 border-emerald-500 text-emerald-400 rounded-full flex items-center justify-center mx-auto mb-4 animate-bounce">
                        <ThumbsUp className="w-8 h-8" />
                      </div>
                      
                      <h4 className="text-2xl sm:text-3xl font-anton uppercase text-white tracking-wide mb-3">SUCCESSFULLY SUBMITTED!</h4>
                      
                      {/* Personal Dynamic greeting based on filled details */}
                      <div className="bg-emerald-950/30 border border-emerald-500/20 rounded-2xl p-4 max-w-sm mx-auto shadow-inner text-xs sm:text-sm leading-relaxed text-emerald-100/90 font-mono space-y-3">
                        <p>
                          Hi <strong className="text-white uppercase font-sans tracking-wide">{formData.name}</strong>, NexaMind has received your proposal for <strong className="text-amber-300 font-sans">{formData.projectType}</strong>.
                        </p>
                        <p className="text-white/80">
                          Our master engineers are now analyzing your vision: <span className="italic block mt-1 text-white/95">"{formData.details}"</span>
                        </p>
                        <p>
                          We will reach out to you within hours at: <strong className="text-emerald-300 select-all">{formData.email}</strong>
                        </p>
                      </div>

                      <button
                        onClick={closeDiscoveryForm}
                        className="mt-6 px-6 py-3 rounded-full bg-white text-slate-900 font-bold uppercase text-xs tracking-wider transition-all duration-150 hover:bg-[#EF4444] hover:text-white hover:scale-105 active:scale-95 cursor-pointer focus:outline-none shadow-md"
                      >
                        CLOSE SECURE SHELL
                      </button>
                    </div>
                  )}
                </div>

                {/* Bottom Navigation Buttons inside onboarding */}
                {formStep < 5 && (
                  <div className="flex justify-between items-center pt-4 border-t border-white/5">
                    {/* Back button */}
                    <button
                      onClick={prevFormStep}
                      disabled={formStep === 0}
                      className={`flex items-center gap-1 text-xs uppercase tracking-widest font-bold font-sans transition-colors cursor-pointer focus:outline-none ${
                        formStep === 0 ? 'text-white/10 pointer-events-none' : 'text-white/60 hover:text-white'
                      }`}
                    >
                      <ArrowLeft className="w-4 h-4" />
                      <span>Back</span>
                    </button>

                    {/* Step counters in pure text */}
                    <span className="text-[10px] font-mono text-white/40">
                      STEP {formStep === 4 ? 'REVIEW' : `0${formStep + 1}`} OF 05
                    </span>

                    {/* Next action button */}
                    <button
                      onClick={nextFormStep}
                      disabled={
                        (formStep === 0 && !formData.name.trim()) ||
                        (formStep === 1 && !formData.email.trim()) ||
                        (formStep === 3 && !formData.details.trim())
                      }
                      className={`flex items-center gap-1.5 px-5 py-2.5 rounded-full font-sans text-xs uppercase tracking-widest font-extrabold cursor-pointer transition-all focus:outline-none ${
                        (formStep === 0 && !formData.name.trim()) ||
                        (formStep === 1 && !formData.email.trim()) ||
                        (formStep === 3 && !formData.details.trim())
                          ? 'bg-white/5 border border-white/10 text-white/20 cursor-not-allowed'
                          : 'bg-[#EF4444] hover:bg-[#F43F5E] text-white shadow-md shadow-[#EF4444]/20 hover:scale-103'
                      }`}
                    >
                      <span>{formStep === 4 ? 'LAUNCH' : 'Next'}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}

              </div>

              {/* RIGHT SIDE: Interactive Character Studio (6 Cols on desktop) with 3D miniature Carousel turntable */}
              <div
                id="form-character-stage"
                className="flex flex-col items-center justify-between p-6 md:p-8 relative overflow-hidden select-none w-full md:w-[380px] h-[340px] md:h-auto shrink-0"
                style={{
                  backgroundColor: IMAGES[getFormActiveIndex()].bg,
                  transition: 'background-color 650ms cubic-bezier(0.4, 0, 0.2, 1)',
                }}
              >
                {/* Subtle light halo surrounding character */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-white/10 pointer-events-none" />
                <div className="absolute top-[35%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full bg-white/10 blur-3xl pointer-events-none animate-pulse" />

                {/* Playful Interactive Speech Bubble */}
                <div
                  id="character-speech-bubble"
                  className="relative bg-white text-slate-900 border-2 border-slate-950 font-medium text-xs rounded-2xl py-2.5 px-4 max-w-[280px] leading-tight text-center shadow-lg transform translate-y-2 select-none animate-bounce animate-duration-3000"
                  style={{ zIndex: 50 }}
                >
                  {formStep === 0 && (
                    <span>"Aha! Let's get started. Type your name so I can customize my greetings! 💡"</span>
                  )}
                  {formStep === 1 && (
                    <span>"Wow, hi {formData.name || 'friend'}! Type your email so we can communicate smoothly! ✉️"</span>
                  )}
                  {formStep === 2 && (
                    <span>"Sweet! Website? Mobile app? Choose the icon to transform my appearance! 🚀"</span>
                  )}
                  {formStep === 3 && (
                    <span>"Fascinating! A {formData.projectType}. Detail your vision so we can build it beautifully! 📝"</span>
                  )}
                  {formStep === 4 && (
                    <span>"I am EXTREMELY HAPPY! Look at this clean layout. Standard premium quality! Ready? 🎉"</span>
                  )}
                  {formStep === 5 && (
                    <span className="font-bold text-emerald-700">"SUCCESS!! 👍 We recorded your plan. NexaMind is on it! See you soon! 🤝"</span>
                  )}

                  {/* Speech Bubble Arrow */}
                  <div className="absolute bottom-[-10px] left-1/2 -translate-x-1/2 w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-t-[10px] border-t-white" />
                </div>

                {/* Animated Character Hero Sitting Stage (Turntable 3D mini-carousel) */}
                <div className="relative w-full h-[62%] overflow-visible flex items-end justify-center select-none">
                  {IMAGES.map((charImg, idx) => {
                    const isActive = idx === getFormActiveIndex();
                    const stateStyles = getFormCharRoleStyle(idx);

                    return (
                      <div
                        key={idx}
                        className="absolute bottom-0 select-none pointer-events-none transition-all duration-650 ease-out"
                        style={{
                          height: '92%',
                          width: '100%',
                          willChange: 'transform, opacity, filter, left',
                          ...stateStyles,
                        }}
                      >
                        <img
                          src={charImg.src}
                          alt={`Interactive companion character ${idx}`}
                          className={`w-full h-full object-contain object-bottom select-none transition-all duration-300 ${
                            isActive && characterReaction === 'listening' 
                              ? 'scale-110 -translate-y-2.5 rotate-3' 
                              : isActive && characterReaction === 'thumbsup'
                              ? 'scale-108 -translate-y-4'
                              : 'scale-100 hover:scale-105'
                          }`}
                          referrerPolicy="no-referrer"
                        />
                      </div>
                    );
                  })}

                  {/* Floating celebration Thumbs up Badge for submit success state */}
                  {formStep === 5 && (
                    <div className="absolute top-2 right-12 bg-emerald-500 border-2 border-white text-white p-3 rounded-full shadow-2xl animate-bounce flex items-center justify-center" style={{ zIndex: 60 }}>
                      <ThumbsUp className="w-8 h-8 fill-white" />
                    </div>
                  )}

                  {/* Star dust effect overlay when happy step */}
                  {formStep >= 4 && (
                    <div className="absolute inset-0 pointer-events-none flex items-center justify-center" style={{ zIndex: 40 }}>
                      <div className="text-white text-xs opacity-70 absolute top-4 left-6 animate-ping">✨</div>
                      <div className="text-white text-sm opacity-60 absolute bottom-12 right-6 animate-ping" style={{ animationDelay: '300ms' }}>✨</div>
                      <div className="text-white text-lg opacity-80 absolute top-16 right-10 animate-bounce">❤️</div>
                    </div>
                  )}
                </div>

                {/* Character Name Label Footer inside stage */}
                <div className="text-center">
                  <span className="text-[10px] uppercase tracking-widest font-mono text-white/50">ACTIVE BRIEF COMPANION</span>
                  <div className="text-sm font-bold text-white uppercase mt-0.5 tracking-wider font-sans flex items-center justify-center gap-1.5">
                    <span>MIND HERO 0{getFormActiveIndex() + 1}</span>
                    <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  </div>
                </div>

              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
