import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Hero.css';
import mobileBg from '../assets/mobile-bg.jpeg';

gsap.registerPlugin(ScrollTrigger);

// Preload all seq-1-1 images
const frameCount = 40;
const frames = Array.from({ length: frameCount }, (_, i) => {
  const num = String(i + 1).padStart(3, '0');
  return `/seq-1-1/ezgif-frame-${num}.jpg`;
});

const Hero = () => {
  const heroRef = useRef(null);
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const imagesRef = useRef([]);
  const [imagesLoaded, setImagesLoaded] = useState(false);

  // Preload images
  useEffect(() => {
    let loadedCount = 0;
    const images = [];

    frames.forEach((src, index) => {
      const img = new Image();
      img.onload = () => {
        loadedCount++;
        if (loadedCount === frameCount) {
          setImagesLoaded(true);
        }
      };
      img.onerror = () => {
        console.error(`Failed to load image: ${src}`);
        loadedCount++;
        if (loadedCount === frameCount) setImagesLoaded(true);
      };
      img.src = src;
      images[index] = img;
    });

    imagesRef.current = images;
  }, []);

  // Setup scroll animation once images are loaded
  useEffect(() => {
    if (!imagesLoaded) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const container = containerRef.current;

    // Cache dimensions for performance
    let cachedWidth = 0;
    let cachedHeight = 0;
    let cachedDpr = 1;

    // Set canvas size with high DPI support for sharper image quality
    const setCanvasSize = () => {
      cachedDpr = window.devicePixelRatio || 1;
      // Get actual canvas display size from CSS
      const rect = canvas.getBoundingClientRect();
      cachedWidth = rect.width;
      cachedHeight = rect.height;
      
      // Set canvas buffer size with DPI scaling for crisp rendering
      canvas.width = cachedWidth * cachedDpr;
      canvas.height = cachedHeight * cachedDpr;
      
      // Enable high quality image rendering
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
    };
    setCanvasSize();
    window.addEventListener('resize', setCanvasSize);

    // Draw frame function - uses cached dimensions for performance
    const drawFrame = (index) => {
      const img = imagesRef.current[index];
      if (!img) return;

      // Clear canvas
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Use cached dimensions (no expensive getBoundingClientRect call)
      const displayWidth = cachedWidth;
      const displayHeight = cachedHeight;

      // Calculate dimensions using COVER mode (fill entire canvas, may crop)
      const imgRatio = img.width / img.height;
      const canvasRatio = displayWidth / displayHeight;

      let drawWidth, drawHeight, drawX, drawY;

      if (imgRatio > canvasRatio) {
        // Image is wider - fit to height, crop sides
        drawHeight = displayHeight;
        drawWidth = displayHeight * imgRatio;
        drawX = (displayWidth - drawWidth) / 2;
        drawY = 0;
      } else {
        // Image is taller - fit to width, crop top/bottom
        drawWidth = displayWidth;
        drawHeight = displayWidth / imgRatio;
        drawX = 0;
        drawY = (displayHeight - drawHeight) / 2;
      }

      // Apply DPI scale and draw with high quality
      ctx.setTransform(cachedDpr, 0, 0, cachedDpr, 0, 0);
      ctx.drawImage(img, drawX, drawY, drawWidth, drawHeight);
    };

    // Draw initial frame
    drawFrame(0);

    // Track last frame to avoid unnecessary redraws
    let lastDrawnFrame = 0;

    // Simple scroll trigger - direct frame update
    // Use ScrollTrigger.matchMedia to only enable pinning/scrubbing on desktop
    const mm = gsap.matchMedia();
    
    mm.add("(min-width: 769px)", () => {
      ScrollTrigger.create({
        trigger: container,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.1,
        onUpdate: (self) => {
          const frameIndex = Math.min(
            frameCount - 1,
            Math.floor(self.progress * frameCount)
          );
          
          // Only redraw if frame changed
          if (frameIndex !== lastDrawnFrame) {
            drawFrame(frameIndex);
            lastDrawnFrame = frameIndex;
          }
        },
      });
    });

    return () => {
      // scrollTrigger.kill(); // Handled by matchMedia revert? Not entirely, but ctx.revert() handles it if inside context. 
      // Since we used mm.add, we should revert mm. Use a ref to store mm if needed, or just let useEffect cleanup.
      mm.revert();
      window.removeEventListener('resize', setCanvasSize);
    };
  }, [imagesLoaded]);

  // Text animations
  useEffect(() => {
    // ... existing text animation code ...
    const ctx = gsap.context(() => {
      // ... same animations ...
      // Set initial state
      gsap.set('.hero-label', { opacity: 1, y: 0 });
      gsap.set('.hero-title .char', { opacity: 1, y: 0 });
      gsap.set('.hero-subtitle', { opacity: 1, y: 0 });
      gsap.set('.hero-cta', { opacity: 1, y: 0 });
      gsap.set('.hero-scroll-indicator', { opacity: 1 });

      // Animate from hidden state
      gsap.from('.hero-label', { 
        opacity: 0, 
        y: 30, 
        duration: 0.8,
        delay: 0.3,
        ease: 'power2.out'
      });

      gsap.from('.hero-title .char', { 
        opacity: 0, 
        y: 50,
        duration: 0.6,
        stagger: 0.05,
        delay: 0.5,
        ease: 'power2.out'
      });

      gsap.from('.hero-subtitle', { 
        opacity: 0, 
        y: 30, 
        duration: 0.8,
        delay: 1.2,
        ease: 'power2.out'
      });

      gsap.from('.hero-cta', { 
        opacity: 0, 
        y: 20, 
        duration: 0.6,
        delay: 1.5,
        ease: 'power2.out'
      });

      gsap.from('.hero-scroll-indicator', { 
        opacity: 0, 
        duration: 0.5,
        delay: 1.8,
        ease: 'power2.out'
      });

    }, heroRef);

    return () => ctx.revert();
  }, []);

  // Split title into characters for animation
  const title = 'SHASHANK M S';
  const chars = title.split('').map((char, i) => (
    <span key={i} className="char">
      {char === ' ' ? '\u00A0' : char}
    </span>
  ));

  return (
    <div className="hero-scroll-container" ref={containerRef}>
      <section className="hero" ref={heroRef}>
        <div className="hero-bg-gradient"></div>

        {/* Sticky Canvas for Image Sequence (Desktop) */}
        <canvas ref={canvasRef} className="hero-sequence-canvas" />



        {/* Mobile Background Image */}
        <div 
          className="hero-mobile-bg" 
          style={{ 
            backgroundImage: `url(${mobileBg})`,
            backgroundColor: '#000000' /* Fallback */
          }} 
        />

        <div className="hero-content">
          <span className="hero-label">
            <span className="hero-label-text">Software Engineer <span className="hero-at-symbol">@</span></span>
            <span className="ibm-rebus-badge">
              <img src="/IBM_emoji.png" alt="IBM" className="ibm-rebus-logo" />
            </span>
          </span>

          <h1 className="hero-title">
            {chars}
          </h1>

          <p className="hero-subtitle">
            Software engineer passionate about full-stack development and cloud technologies.<br />
           Outside of work, you'll probably find me watching movies, or binge-watching web series.
          </p>

          <div className="hero-cta">
            <a href="#projects" className="btn btn-primary">
              <span>View My Work</span>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path
                  d="M12 5L12 19M12 19L19 12M12 19L5 12"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
            <a href="#contact" className="btn btn-secondary">
              <span>Contact Me</span>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path
                  d="M3 8L10.89 13.26C11.2187 13.4793 11.6049 13.5963 12 13.5963C12.3951 13.5963 12.7813 13.4793 13.11 13.26L21 8M5 19H19C19.5304 19 20.0391 18.7893 20.4142 18.4142C20.7893 18.0391 21 17.5304 21 17V7C21 6.46957 20.7893 5.96086 20.4142 5.58579C20.0391 5.21071 19.5304 5 19 5H5C4.46957 5 3.96086 5.21071 3.58579 5.58579C3.21071 5.96086 3 6.46957 3 7V17C3 17.5304 3.21071 18.0391 3.58579 18.4142C3.96086 18.7893 4.46957 19 5 19Z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </div>
        </div>

        {/* Mobile Scroll Down Indicator */}
        <a href="#about" className="mobile-scroll-down" aria-label="Scroll down to About section">
          <span className="mobile-scroll-text">SCROLL DOWN</span>
          <div className="mobile-scroll-arrow">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 5L12 19M12 19L19 12M12 19L5 12"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </a>
      </section>
    </div>
  );
};

export default Hero;
