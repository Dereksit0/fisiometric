'use client';

import { useRef, useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { WHATSAPP_LINKS } from '@/lib/constants';
import { slideInLeft, slideInRight, VIEWPORT } from '@/lib/animations';
import { SectionWrapper } from '@/components/ui/SectionWrapper';

/* ── Helpers ── */
function formatTime(s: number): string {
  if (isNaN(s) || !isFinite(s)) return '0:00';
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60);
  return `${m}:${sec.toString().padStart(2, '0')}`;
}

/* ── SVG icon components ── */
function IconPlay() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="#000" xmlns="http://www.w3.org/2000/svg">
      <path d="M7 4.5v15l13-7.5L7 4.5z" />
    </svg>
  );
}
function IconPause() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="#FFDB01" xmlns="http://www.w3.org/2000/svg">
      <rect x="5"  y="3" width="4" height="18" rx="1.5" />
      <rect x="15" y="3" width="4" height="18" rx="1.5" />
    </svg>
  );
}
function IconPlaySmall() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="#FFDB01" xmlns="http://www.w3.org/2000/svg">
      <path d="M7 4.5v15l13-7.5L7 4.5z" />
    </svg>
  );
}
function IconVolume() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#FFDB01" strokeWidth="1.8" strokeLinecap="round" xmlns="http://www.w3.org/2000/svg">
      <path d="M11 5L6 9H2v6h4l5 4V5z" fill="#FFDB01" stroke="none" />
      <path d="M19.07 4.93a10 10 0 010 14.14" />
      <path d="M15.54 8.46a5 5 0 010 7.07" />
    </svg>
  );
}
function IconMuted() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#FFDB01" strokeWidth="1.8" strokeLinecap="round" xmlns="http://www.w3.org/2000/svg">
      <path d="M11 5L6 9H2v6h4l5 4V5z" fill="#FFDB01" stroke="none" />
      <line x1="23" y1="9" x2="17" y2="15" />
      <line x1="17" y1="9" x2="23" y2="15" />
    </svg>
  );
}
function IconFullscreen() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#FFDB01" strokeWidth="2" strokeLinecap="round" xmlns="http://www.w3.org/2000/svg">
      <path d="M8 3H5a2 2 0 00-2 2v3M21 8V5a2 2 0 00-2-2h-3M3 16v3a2 2 0 002 2h3M16 21h3a2 2 0 002-2v-3" />
    </svg>
  );
}
function IconExitFullscreen() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#FFDB01" strokeWidth="2" strokeLinecap="round" xmlns="http://www.w3.org/2000/svg">
      <path d="M8 3v3a2 2 0 01-2 2H3M21 8h-3a2 2 0 01-2-2V3M3 16h3a2 2 0 012 2v3M16 21v-3a2 2 0 012-2h3" />
    </svg>
  );
}

/* ── Custom Video Player ── */
function CustomVideoPlayer() {
  const videoRef      = useRef<HTMLVideoElement>(null);
  const containerRef  = useRef<HTMLDivElement>(null);
  const progressRef   = useRef<HTMLDivElement>(null);
  const hideTimerRef  = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [isPlaying,    setIsPlaying]    = useState(false);
  const [currentTime,  setCurrentTime]  = useState(0);
  const [duration,     setDuration]     = useState(0);
  const [isMuted,      setIsMuted]      = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const [isDragging,   setIsDragging]   = useState(false);

  /* Hide controls after 3 s while playing */
  const resetHideTimer = useCallback(() => {
    if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
    setShowControls(true);
    if (isPlaying) {
      hideTimerRef.current = setTimeout(() => setShowControls(false), 3000);
    }
  }, [isPlaying]);

  useEffect(() => () => { if (hideTimerRef.current) clearTimeout(hideTimerRef.current); }, []);

  /* Fullscreen change listener */
  useEffect(() => {
    const onFsChange = () => setIsFullscreen(!!document.fullscreenElement);
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  /* Play / pause */
  const togglePlay = useCallback(() => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) { v.play(); setIsPlaying(true); }
    else          { v.pause(); setIsPlaying(false); setShowControls(true); }
    resetHideTimer();
  }, [resetHideTimer]);

  /* Mute */
  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setIsMuted(v.muted);
  };

  /* Fullscreen */
  const toggleFullscreen = () => {
    const el = containerRef.current;
    if (!el) return;
    if (!document.fullscreenElement) {
      el.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen();
    }
  };

  /* Seek via progress bar */
  const seekTo = (e: React.MouseEvent<HTMLDivElement> | React.TouchEvent<HTMLDivElement>) => {
    const bar = progressRef.current;
    const v   = videoRef.current;
    if (!bar || !v || !duration) return;
    const rect  = bar.getBoundingClientRect();
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    v.currentTime = ratio * duration;
    setCurrentTime(v.currentTime);
  };

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div
      ref={containerRef}
      className="relative w-full overflow-hidden select-none"
      style={{
        maxWidth: '340px',
        aspectRatio: '9 / 16',
        borderRadius: '1.75rem',
        border: '2px solid rgba(255,219,1,0.35)',
        boxShadow: '0 0 56px rgba(255,219,1,0.10), 0 28px 56px rgba(0,0,0,0.6)',
        background: '#000',
      }}
      onMouseMove={resetHideTimer}
      onMouseLeave={() => { if (isPlaying && !isDragging) setShowControls(false); }}
      onTouchStart={resetHideTimer}
    >
      {/* Video */}
      <video
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-cover"
        playsInline
        preload="metadata"
        poster="/imgs/banner.png"
        onClick={togglePlay}
        onTimeUpdate={() => setCurrentTime(videoRef.current?.currentTime ?? 0)}
        onLoadedMetadata={() => setDuration(videoRef.current?.duration ?? 0)}
        onEnded={() => { setIsPlaying(false); setShowControls(true); }}
        aria-label="Video de presentación de Fisiometric"
      >
        <source src="/videos/video1.mp4" type="video/mp4" />
      </video>

      {/* ── Big center play button (while paused) ── */}
      {!isPlaying && (
        <button
          onClick={togglePlay}
          className="absolute inset-0 flex items-center justify-center z-10 w-full h-full bg-transparent border-none cursor-pointer"
          aria-label="Reproducir"
        >
          <span
            className="flex items-center justify-center rounded-full transition-transform duration-200 hover:scale-110 active:scale-95"
            style={{
              width: '68px',
              height: '68px',
              background: '#FFDB01',
              boxShadow: '0 0 0 12px rgba(255,219,1,0.18), 0 0 40px rgba(255,219,1,0.35)',
            }}
          >
            <IconPlay />
          </span>
        </button>
      )}

      {/* ── Controls bar ── */}
      <div
        className="absolute bottom-0 left-0 right-0 z-20 transition-all duration-300 pointer-events-none"
        style={{
          opacity:    showControls ? 1 : 0,
          transform:  showControls ? 'translateY(0)' : 'translateY(6px)',
          background: 'linear-gradient(to top, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.55) 55%, transparent 100%)',
          paddingTop: '56px',
        }}
      >
        <div className="px-4 pb-5 pointer-events-auto">

          {/* Progress track */}
          <div
            ref={progressRef}
            className="relative w-full mb-3 cursor-pointer group/bar"
            style={{ height: '14px', display: 'flex', alignItems: 'center' }}
            onClick={seekTo}
            onMouseDown={() => setIsDragging(true)}
            onMouseUp={() => setIsDragging(false)}
            onTouchMove={seekTo}
            onTouchEnd={() => setIsDragging(false)}
          >
            {/* Track bg */}
            <div
              className="absolute inset-0 rounded-full transition-all duration-150 group-hover/bar:h-[6px]"
              style={{
                top: '50%', transform: 'translateY(-50%)',
                height: '3px', background: 'rgba(255,255,255,0.18)',
              }}
            />
            {/* Filled */}
            <div
              className="absolute rounded-full transition-all duration-100 group-hover/bar:h-[6px]"
              style={{
                top: '50%', transform: 'translateY(-50%)',
                left: 0, width: `${progress}%`,
                height: '3px', background: '#FFDB01',
              }}
            />
            {/* Thumb */}
            <div
              className="absolute w-3.5 h-3.5 rounded-full opacity-0 group-hover/bar:opacity-100 transition-opacity duration-150 -translate-y-1/2"
              style={{
                top: '50%', left: `${progress}%`, transform: `translateX(-50%) translateY(-50%)`,
                background: '#FFDB01', boxShadow: '0 0 10px rgba(255,219,1,0.7)',
              }}
            />
          </div>

          {/* Buttons row */}
          <div className="flex items-center justify-between">

            {/* Left: play · mute · time */}
            <div className="flex items-center gap-2">
              {/* Play / Pause */}
              <button
                onClick={togglePlay}
                className="flex items-center justify-center w-8 h-8 rounded-full transition-colors duration-150 hover:bg-white/10 active:bg-white/20 border-none cursor-pointer bg-transparent"
                aria-label={isPlaying ? 'Pausar' : 'Reproducir'}
              >
                {isPlaying ? <IconPause /> : <IconPlaySmall />}
              </button>

              {/* Mute */}
              <button
                onClick={toggleMute}
                className="flex items-center justify-center w-8 h-8 rounded-full transition-colors duration-150 hover:bg-white/10 active:bg-white/20 border-none cursor-pointer bg-transparent"
                aria-label={isMuted ? 'Activar sonido' : 'Silenciar'}
              >
                {isMuted ? <IconMuted /> : <IconVolume />}
              </button>

              {/* Time */}
              <span
                className="text-white/70 tabular-nums"
                style={{ fontSize: '11px', fontFamily: 'monospace', letterSpacing: '0.02em' }}
              >
                {formatTime(currentTime)}
                <span className="text-white/35 mx-0.5">/</span>
                {formatTime(duration)}
              </span>
            </div>

            {/* Right: fullscreen */}
            <button
              onClick={toggleFullscreen}
              className="flex items-center justify-center w-8 h-8 rounded-full transition-colors duration-150 hover:bg-white/10 active:bg-white/20 border-none cursor-pointer bg-transparent"
              aria-label={isFullscreen ? 'Salir de pantalla completa' : 'Pantalla completa'}
            >
              {isFullscreen ? <IconExitFullscreen /> : <IconFullscreen />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Section ── */
export function VideoSection() {
  return (
    <SectionWrapper background="dark-2">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

        {/* Left: Text content */}
        <motion.div
          variants={slideInLeft}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          className="flex flex-col items-center lg:items-start text-center lg:text-left order-1"
        >
          <p className="text-brand-gold text-xs font-semibold tracking-[0.3em] uppercase mb-4">
            Nuestra historia
          </p>
          <h2
            className="font-bebas text-brand-white leading-tight mb-5"
            style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}
          >
            CONÓCENOS
          </h2>
          <p className="text-brand-gray text-sm leading-relaxed mb-4 max-w-md">
            Somos una clínica de fisioterapia especializada en Puebla, comprometida con
            devolverte la movilidad, eliminar el dolor y mejorar tu calidad de vida.
          </p>
          <p className="text-brand-gray text-sm leading-relaxed mb-8 max-w-md">
            Contamos con equipo de última generación y un equipo profesional que diseña
            un plan completamente personalizado para ti desde la primera sesión.
          </p>

          {/* Stats */}
          <div
            className="grid grid-cols-3 gap-6 w-full max-w-md mb-8 py-6"
            style={{
              borderTop:    '1px solid rgba(255,219,1,0.15)',
              borderBottom: '1px solid rgba(255,219,1,0.15)',
            }}
          >
            {[
              { value: '500+', label: 'Pacientes atendidos' },
              { value: '5★',   label: 'Calificación promedio' },
              { value: '4+',   label: 'Especialidades' },
            ].map((stat) => (
              <div key={stat.label} className="flex flex-col items-center lg:items-start gap-1">
                <span className="font-bebas text-brand-gold text-3xl leading-none">{stat.value}</span>
                <span className="text-brand-gray text-xs leading-tight">{stat.label}</span>
              </div>
            ))}
          </div>

          <a
            href={WHATSAPP_LINKS.valuation}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold px-7 py-3.5 rounded-lg font-bold text-sm"
          >
            Agenda tu valoración gratuita →
          </a>
        </motion.div>

        {/* Right: Custom video player (9:16) */}
        <motion.div
          variants={slideInRight}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          className="flex justify-center order-2"
        >
          <CustomVideoPlayer />
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
