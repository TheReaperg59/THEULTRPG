import React, { useEffect, useRef, useState } from 'react';

// ============================================================================
// 🎨 ULTRA POLISHED VISUAL EFFECTS SYSTEM
// ============================================================================

interface Particle {
  id: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  opacity: number;
  color: string;
  life: number;
  maxLife: number;
}

// Floating Particles Background
export function FloatingParticles({ count = 50, colors = ['#a855f7', '#3b82f6', '#06b6d4', '#10b981'] }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const animationRef = useRef<number>();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Initialize particles
    particlesRef.current = Array.from({ length: count }, (_, i) => ({
      id: `particle-${i}`,
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.5,
      size: Math.random() * 3 + 1,
      opacity: Math.random() * 0.5 + 0.2,
      color: colors[Math.floor(Math.random() * colors.length)],
      life: Math.random() * 1000,
      maxLife: 1000 + Math.random() * 2000
    }));

    // Animation loop
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particlesRef.current.forEach(particle => {
        // Update position
        particle.x += particle.vx;
        particle.y += particle.vy;
        particle.life += 1;

        // Wrap around screen
        if (particle.x < 0) particle.x = canvas.width;
        if (particle.x > canvas.width) particle.x = 0;
        if (particle.y < 0) particle.y = canvas.height;
        if (particle.y > canvas.height) particle.y = 0;

        // Update opacity based on life
        const lifeRatio = particle.life / particle.maxLife;
        particle.opacity = Math.sin(lifeRatio * Math.PI) * 0.5 + 0.2;

        // Reset particle if life expired
        if (particle.life >= particle.maxLife) {
          particle.life = 0;
          particle.x = Math.random() * canvas.width;
          particle.y = Math.random() * canvas.height;
        }

        // Draw particle
        ctx.save();
        ctx.globalAlpha = particle.opacity;
        ctx.fillStyle = particle.color;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // Add glow effect
        const gradient = ctx.createRadialGradient(
          particle.x, particle.y, 0,
          particle.x, particle.y, particle.size * 3
        );
        gradient.addColorStop(0, `${particle.color}40`);
        gradient.addColorStop(1, 'transparent');
        
        ctx.save();
        ctx.globalAlpha = particle.opacity * 0.3;
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size * 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [count, colors]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ background: 'transparent' }}
    />
  );
}

// Animated Background Gradient
export function AnimatedGradientBackground() {
  return (
    <div className="fixed inset-0 z-0">
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-blue-900/20 to-teal-900/20 animate-gradient-shift" />
      <div className="absolute inset-0 bg-gradient-to-tl from-pink-900/10 via-purple-900/10 to-blue-900/10 animate-gradient-shift" style={{ animationDelay: '2s' }} />
      <div className="absolute inset-0 bg-gradient-to-r from-indigo-900/15 via-purple-900/15 to-pink-900/15 animate-gradient-shift" style={{ animationDelay: '4s' }} />
    </div>
  );
}

// Loading Spinner with Advanced Animation
export function LoadingSpinner({ size = 'medium', text = 'Loading...' }) {
  const sizeClasses = {
    small: 'w-6 h-6',
    medium: 'w-12 h-12',
    large: 'w-20 h-20'
  };

  return (
    <div className="flex flex-col items-center justify-center space-y-4">
      <div className="relative">
        <div className={`${sizeClasses[size]} border-4 border-purple-200/20 border-t-purple-500 rounded-full animate-spin`} />
        <div className={`absolute inset-0 ${sizeClasses[size]} border-4 border-transparent border-r-blue-500 rounded-full animate-spin`} style={{ animationDirection: 'reverse', animationDuration: '0.8s' }} />
      </div>
      <div className="text-white/80 text-sm animate-pulse">{text}</div>
      <div className="loading-dots">
        <span></span>
        <span></span>
        <span></span>
      </div>
    </div>
  );
}

// Typewriter Effect Component
export function TypewriterText({ text, speed = 50, className = '' }) {
  const [displayText, setDisplayText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (currentIndex < text.length) {
      const timeout = setTimeout(() => {
        setDisplayText(prev => prev + text[currentIndex]);
        setCurrentIndex(prev => prev + 1);
      }, speed);

      return () => clearTimeout(timeout);
    }
  }, [currentIndex, text, speed]);

  return (
    <span className={`${className} font-mono`}>
      {displayText}
      {currentIndex < text.length && (
        <span className="animate-pulse text-purple-400">|</span>
      )}
    </span>
  );
}

// Glitch Effect Component
export function GlitchText({ children, className = '' }) {
  const [isGlitching, setIsGlitching] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsGlitching(true);
      setTimeout(() => setIsGlitching(false), 200);
    }, 3000 + Math.random() * 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <span 
      className={`relative inline-block ${className} ${isGlitching ? 'animate-pulse' : ''}`}
      style={{
        textShadow: isGlitching ? '2px 0 #ff0000, -2px 0 #00ffff' : 'none'
      }}
    >
      {children}
      {isGlitching && (
        <>
          <span 
            className="absolute inset-0 text-red-500 opacity-80"
            style={{ transform: 'translate(2px, 0)' }}
          >
            {children}
          </span>
          <span 
            className="absolute inset-0 text-cyan-500 opacity-80"
            style={{ transform: 'translate(-2px, 0)' }}
          >
            {children}
          </span>
        </>
      )}
    </span>
  );
}

// Pulsing Orb Effect
export function PulsingOrb({ color = 'purple', size = 'medium', intensity = 'medium' }) {
  const sizeClasses = {
    small: 'w-4 h-4',
    medium: 'w-8 h-8',
    large: 'w-16 h-16'
  };

  const colorClasses = {
    purple: 'bg-purple-500',
    blue: 'bg-blue-500',
    green: 'bg-green-500',
    red: 'bg-red-500',
    yellow: 'bg-yellow-500'
  };

  const intensityClasses = {
    low: 'animate-pulse',
    medium: 'animate-pulse-glow',
    high: 'animate-bounce'
  };

  return (
    <div className={`${sizeClasses[size]} ${colorClasses[color]} rounded-full ${intensityClasses[intensity]} shadow-lg`}>
      <div className={`w-full h-full ${colorClasses[color]} rounded-full opacity-50 blur-sm`} />
    </div>
  );
}

// Floating Action Button with Ripple Effect
export function FloatingActionButton({ children, onClick, className = '' }) {
  const [ripples, setRipples] = useState<{ id: string; x: number; y: number }[]>([]);

  const handleClick = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const newRipple = {
      id: `ripple-${Date.now()}`,
      x,
      y
    };

    setRipples(prev => [...prev, newRipple]);
    
    setTimeout(() => {
      setRipples(prev => prev.filter(ripple => ripple.id !== newRipple.id));
    }, 600);

    onClick?.(e);
  };

  return (
    <button
      onClick={handleClick}
      className={`relative overflow-hidden rounded-full bg-gradient-to-r from-purple-600 to-blue-600 p-4 text-white shadow-lg hover-lift transition-all duration-300 ${className}`}
    >
      {children}
      {ripples.map(ripple => (
        <span
          key={ripple.id}
          className="absolute rounded-full bg-white/30 animate-ping"
          style={{
            left: ripple.x - 10,
            top: ripple.y - 10,
            width: 20,
            height: 20,
            animationDuration: '0.6s'
          }}
        />
      ))}
    </button>
  );
}

// Progress Bar with Glow Effect
export function GlowingProgressBar({ 
  value, 
  max = 100, 
  color = 'purple', 
  showValue = true, 
  animated = true,
  className = '' 
}) {
  const percentage = Math.min((value / max) * 100, 100);
  
  const colorClasses = {
    purple: 'from-purple-600 to-purple-400',
    blue: 'from-blue-600 to-blue-400',
    green: 'from-green-600 to-green-400',
    red: 'from-red-600 to-red-400',
    yellow: 'from-yellow-600 to-yellow-400'
  };

  return (
    <div className={`relative w-full ${className}`}>
      <div className="h-3 bg-gray-700/50 rounded-full overflow-hidden backdrop-blur-sm">
        <div 
          className={`h-full bg-gradient-to-r ${colorClasses[color]} transition-all duration-700 ease-out relative ${animated ? 'progress-bar' : ''}`}
          style={{ width: `${percentage}%` }}
        >
          <div className="absolute inset-0 bg-white/20 animate-pulse" />
        </div>
      </div>
      {showValue && (
        <div className="absolute right-2 top-1/2 transform -translate-y-1/2 text-xs text-white font-bold">
          {Math.round(percentage)}%
        </div>
      )}
      <div 
        className={`absolute top-0 left-0 h-3 bg-gradient-to-r ${colorClasses[color]} rounded-full blur-md opacity-50 transition-all duration-700`}
        style={{ width: `${percentage}%` }}
      />
    </div>
  );
}

// Matrix Rain Effect
export function MatrixRain({ intensity = 'medium' }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const characters = '01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン';
    const fontSize = 14;
    const columns = canvas.width / fontSize;
    const drops: number[] = Array(Math.floor(columns)).fill(1);

    const intensitySettings = {
      low: { speed: 100, opacity: 0.1 },
      medium: { speed: 50, opacity: 0.15 },
      high: { speed: 25, opacity: 0.2 }
    };

    const settings = intensitySettings[intensity];

    const draw = () => {
      ctx.fillStyle = `rgba(0, 0, 0, ${settings.opacity})`;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = '#0F0';
      ctx.font = `${fontSize}px monospace`;

      for (let i = 0; i < drops.length; i++) {
        const text = characters[Math.floor(Math.random() * characters.length)];
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);

        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
    };

    const interval = setInterval(draw, settings.speed);
    return () => clearInterval(interval);
  }, [intensity]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0 opacity-20"
    />
  );
}

// Notification Toast with Animation
export function AnimatedToast({ 
  message, 
  type = 'info', 
  duration = 3000, 
  onClose 
}: {
  message: string;
  type?: 'success' | 'error' | 'warning' | 'info';
  duration?: number;
  onClose?: () => void;
}) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(() => onClose?.(), 300);
    }, duration);

    return () => clearTimeout(timer);
  }, [duration, onClose]);

  const typeClasses = {
    success: 'from-green-600 to-green-400 border-green-500',
    error: 'from-red-600 to-red-400 border-red-500',
    warning: 'from-yellow-600 to-yellow-400 border-yellow-500',
    info: 'from-blue-600 to-blue-400 border-blue-500'
  };

  return (
    <div className={`
      fixed top-4 right-4 z-50 transform transition-all duration-300
      ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'}
    `}>
      <div className={`
        bg-gradient-to-r ${typeClasses[type]} 
        text-white px-6 py-4 rounded-lg shadow-lg border-l-4 
        backdrop-blur-sm animate-slide-in-right hover-lift
      `}>
        <div className="flex items-center space-x-2">
          <div className="flex-1">{message}</div>
          <button 
            onClick={() => setIsVisible(false)}
            className="text-white/80 hover:text-white transition-colors"
          >
            ×
          </button>
        </div>
      </div>
    </div>
  );
}

// Holographic Card Effect
export function HolographicCard({ children, className = '' }) {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setMousePosition({ x, y });
  };

  const gradientStyle = {
    background: `radial-gradient(circle at ${mousePosition.x * 100}% ${mousePosition.y * 100}%, 
      rgba(168, 85, 247, 0.3) 0%, 
      rgba(59, 130, 246, 0.2) 25%, 
      rgba(6, 182, 212, 0.1) 50%, 
      transparent 70%)`,
  };

  return (
    <div
      className={`relative overflow-hidden rounded-xl transition-all duration-300 ${className} ${isHovered ? 'scale-105' : ''}`}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="absolute inset-0" style={gradientStyle} />
      <div className="relative z-10 glass-morphism p-6">
        {children}
      </div>
      {isHovered && (
        <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 via-blue-500/10 to-teal-500/10 animate-pulse" />
      )}
    </div>
  );
}