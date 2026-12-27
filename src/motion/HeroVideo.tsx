import React, { useEffect, useRef, useState } from 'react';

interface HeroVideoProps {
  /** File name without its ending: /videos/<name>.mp4, <name>-m.mp4 and the matching .webp first pictures. */
  name: string;
  alt: string;
  className?: string;
  /** Where the subject sits when the frame is cropped. */
  position?: string;
  mobilePosition?: string;
  /** False while a carousel shows another slide. */
  active?: boolean;
  /** Slow drift while the hero scrolls away. */
  parallax?: boolean;
  mobileQuery?: string;
  children?: React.ReactNode;
}

type Net = { saveData?: boolean; effectiveType?: string };

/**
 * Hero film. The first picture is painted at once and the film, which starts on that very
 * picture, fades in over it. It rests while off screen, and is not loaded at all when the
 * visitor saves data or prefers reduced motion.
 */
export const HeroVideo: React.FC<HeroVideoProps> = ({
  name,
  alt,
  className = '',
  position = '50% 50%',
  mobilePosition,
  active = true,
  parallax = true,
  mobileQuery = '(max-width: 767px)',
  children,
}) => {
  const box = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [src, setSrc] = useState('');
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const net = (navigator as Navigator & { connection?: Net }).connection;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (net?.saveData || /2g/.test(net?.effectiveType || '')) return;
    const small = matchMedia(mobileQuery);
    const pick = () => { setPlaying(false); setSrc(`/videos/${name}${small.matches ? '-m' : ''}.mp4`); };
    pick();
    small.addEventListener('change', pick);
    return () => small.removeEventListener('change', pick);
  }, [name, mobileQuery]);

  useEffect(() => {
    const v = video.current;
    if (!v || !src) return;
    v.muted = true; // React does not write the attribute; phones need it to start by themselves
    let near = true;
    const sync = () => {
      if (near && active && !document.hidden) v.play().catch(() => {});
      else v.pause();
    };
    const io = new IntersectionObserver(([e]) => { near = e.isIntersecting; sync(); }, { threshold: 0.02 });
    io.observe(v);
    document.addEventListener('visibilitychange', sync);
    sync();
    return () => { io.disconnect(); document.removeEventListener('visibilitychange', sync); };
  }, [src, active]);

  useEffect(() => {
    const el = box.current;
    if (!el || !parallax || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frame = 0;
    const move = () => {
      frame = 0;
      const host = el.parentElement!.getBoundingClientRect();
      if (host.bottom < 0) return;
      const gone = Math.max(0, -host.top);
      el.style.transform = gone ? `translate3d(0,${(gone * 0.22).toFixed(1)}px,0) scale(${(1 + gone * 0.00008).toFixed(4)})` : '';
    };
    const on = () => { frame ||= requestAnimationFrame(move); };
    addEventListener('scroll', on, { passive: true });
    return () => { removeEventListener('scroll', on); cancelAnimationFrame(frame); };
  }, [parallax]);

  const style = { '--hv-pos': position, '--hv-pos-m': mobilePosition ?? position } as React.CSSProperties;
  return (
    <div ref={box} className={`hv ${className}`} style={style}>
      <picture>
        <source media={mobileQuery} srcSet={`/videos/${name}-m.webp`} />
        <img src={`/videos/${name}.webp`} alt={alt} width={1280} height={720} fetchPriority="high" decoding="async" draggable={false} />
      </picture>
      {src && (
        <video
          ref={video}
          key={src}
          src={src}
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
          tabIndex={-1}
          disablePictureInPicture
          onPlaying={() => setPlaying(true)}
          className={playing ? 'hv-on' : ''}
        />
      )}
      {children}
    </div>
  );
};
