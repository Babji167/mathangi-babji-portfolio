'use client';

import { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import styles from './VideoIntro.module.css';

const CinematicLayer = dynamic(() => import('./CinematicLayer'), { ssr: false });

interface VideoIntroProps {
  name?: { first: string; last: string };
  tagline?: string;
  role?: string;
}

export default function VideoIntro({
  name = { first: 'Mathangi', last: 'Babji' },
  tagline = 'DATA ANALYST',
  role = 'Transforming complex data into meaningful insights through Analytics,Business Intelligence, Visualization, and Artificial Intelligence.',
}: VideoIntroProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const bgVideoRef = useRef<HTMLVideoElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const taglineRef = useRef<HTMLSpanElement>(null);
  const firstNameRef = useRef<HTMLDivElement>(null);
  const lastNameRef = useRef<HTMLDivElement>(null);
  const roleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(true);
  const [showSoundHint, setShowSoundHint] = useState(true);
  const [isLoaded, setIsLoaded] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });

  // GSAP entrance animations
  useEffect(() => {
    let gsap: typeof import('gsap').gsap;

    async function initGsap() {
      const gsapModule = await import('gsap');
      gsap = gsapModule.gsap;

      // Initial state — everything hidden
      gsap.set([taglineRef.current, firstNameRef.current, lastNameRef.current, roleRef.current, ctaRef.current], {
        opacity: 0,
        y: 40,
      });

      // Staggered entrance after video loads
      const tl = gsap.timeline({ delay: 0.6 });

      tl.to(taglineRef.current, {
        opacity: 1,
        y: 0,
        duration: 1.1,
        ease: 'power3.out',
      })
        .to(firstNameRef.current, {
          opacity: 1,
          y: 0,
          duration: 1.3,
          ease: 'power4.out',
        }, '-=0.6')
        .to(lastNameRef.current, {
          opacity: 1,
          y: 0,
          duration: 1.3,
          ease: 'power4.out',
        }, '-=1.0')
        .to(roleRef.current, {
          opacity: 1,
          y: 0,
          duration: 1.0,
          ease: 'power3.out',
        }, '-=0.7')
        .to(ctaRef.current, {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: 'power3.out',
        }, '-=0.5');
    }

    initGsap();
  }, [isLoaded]);

  // Auto-hide sound hint
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSoundHint(false);
    }, 5000);
    return () => clearTimeout(timer);
  }, []);

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
  };

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play();
      bgVideoRef.current?.play();
      setIsPlaying(true);
    } else {
      video.pause();
      bgVideoRef.current?.pause();
      setIsPlaying(false);
    }
  };

  const scrollToNext = () => {
    const nextSection = document.querySelector('#about') as HTMLElement;
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: window.innerHeight, behavior: 'smooth' });
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = heroRef.current?.getBoundingClientRect();
    if (!rect) return;
    setMousePos({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  const handleVideoLoad = () => {
    setIsLoaded(true);
  };

  return (
    <section
      ref={heroRef}
      className={styles.hero}
      onMouseMove={handleMouseMove}
    >

      {/* Mesh gradient background field */}
      <div className={styles.meshGradient} />

      {/* Ambient blurred background video */}
      <div className={styles.bgVideoWrapper}>
        <video
          ref={bgVideoRef}
          className={styles.bgVideo}
          src="/hero.mp4"
          autoPlay
          loop
          muted
          playsInline
          aria-hidden="true"
        />
        <div className={styles.bgVideoBloom} />
      </div>

      {/* Ambient floating orbs */}
      <div className={styles.ambientOrbs}>
        <div className={`${styles.ambientOrb} ${styles.orb1}`} />
        <div className={`${styles.ambientOrb} ${styles.orb2}`} />
        <div className={`${styles.ambientOrb} ${styles.orb3}`} />
      </div>

      {/* Soft glow instead of hard borders */}
      <div className={styles.softGlow} />

      {/* Mouse-follow dynamic spotlight */}
      <div
        className={styles.mouseLight}
        style={{ '--mx': `${mousePos.x}%`, '--my': `${mousePos.y}%` } as React.CSSProperties}
      />

      {/* Cinematic gradient overlays */}
      <div className={styles.gradientLeft} />
      <div className={styles.gradientRight} />
      <div className={styles.gradientTop} />
      <div className={styles.gradientBottom} />
      <div className={styles.vignetteOverlay} />

      {/* Primary foreground video */}
      <div className={styles.videoWrapper}>
        <video
          ref={videoRef}
          className={`${styles.video} ${isLoaded ? styles.videoVisible : ''}`}
          src="/hero.mp4"
          autoPlay
          loop
          muted
          playsInline
          onCanPlay={handleVideoLoad}
        />
        {/* Subtle video inner shadow */}
        <div className={styles.videoInnerShadow} />
      </div>

      {/* Three.js Cinematic Particle Layer */}
      <CinematicLayer />

      {/* Film grain texture */}
      <div className={styles.filmGrain} />

      {/* Hero content overlay */}
      <div ref={contentRef} className={styles.content}>
        <div className={styles.contentInner}>
          <span
            ref={taglineRef}
            className={`${styles.tagline} ${styles.textScanner}`}
          >
            {tagline}
          </span>

          <div className={styles.nameBlock}>
            <div ref={firstNameRef} className={styles.firstName}>
              {name.first}
            </div>
            <div ref={lastNameRef} className={styles.lastName}>
              {name.last}
            </div>
          </div>

          <p ref={roleRef} className={styles.role}>
            {role}
          </p>

          <div className={styles.ctaRow}>
            <a href="#projects" className={styles.ctaPrimary}>
              View Projects
            </a>

            <a
              href="https://drive.google.com/file/d/1WjuWyCIHebnl0WNdmu35UE0t9rPrYwQE/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.ctaGhost}
            >
              Download Resume
            </a>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className={styles.controls}>
        <button
          className={styles.controlBtn}
          onClick={togglePlay}
          aria-label={isPlaying ? 'Pause video' : 'Play video'}
          title={isPlaying ? 'Pause' : 'Play'}
        >
          {isPlaying ? (
            <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
              <rect x="6" y="4" width="4" height="16" rx="1" />
              <rect x="14" y="4" width="4" height="16" rx="1" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
              <path d="M8 5v14l11-7z" />
            </svg>
          )}
        </button>

        <button
          className={styles.controlBtn}
          onClick={toggleMute}
          aria-label={isMuted ? 'Unmute video' : 'Mute video'}
          title={isMuted ? 'Unmute' : 'Mute'}
        >
          {isMuted ? (
            <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
              <path d="M16.5 12A4.5 4.5 0 0 0 14 7.97v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
              <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3A4.5 4.5 0 0 0 14 7.97v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z" />
            </svg>
          )}
        </button>
      </div>

      {/* Sound hint badge */}
      <div className={`${styles.soundHint} ${showSoundHint ? styles.soundHintVisible : ''}`}>
        <span className={styles.soundHintDot} />
        Tap for sound
      </div>

      {/* Scroll indicator */}
      <button className={styles.scrollIndicator} onClick={scrollToNext} aria-label="Scroll to next section">
        <span className={styles.scrollLabel}>Scroll</span>
        <span className={styles.scrollLine} />
      </button>
    </section>
  );
}
