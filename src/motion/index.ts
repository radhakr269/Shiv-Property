import Lenis from 'lenis';
import './motion.css';

/**
 * Page motion shared by the Yugark demo sites: weighted wheel scrolling, headings that
 * rise into place and cards that follow one after another. Everything is decoration:
 * with "reduce motion" on, or without JavaScript, the page is simply there.
 */
const EASE = 'cubic-bezier(.16,1,.3,1)';
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

let lenis: Lenis | undefined;

function smoothScroll() {
  lenis = new Lenis({
    lerp: 0.09,
    wheelMultiplier: 0.95,
    anchors: true,
    autoRaf: true,
    allowNestedScroll: true,
    // Full-screen dialogs and drawers keep the browser's own scrolling.
    prevent: (n) => n.classList?.contains('fixed') && n.classList.contains('inset-0'),
  });
}

/** Blocks that arrive one by one: the children of a grid, or a lone heading or paragraph. */
const HEADS = 'main h2, section h2, main h3.reveal';
const TEXTS = 'main h2 + p, section h2 + p, main h2 ~ p';
const GROUPS = 'main .grid, section .grid';
const SKIP = '[data-hero], [data-no-reveal], [role="dialog"], [aria-modal="true"], .fixed, .sticky, header, footer, nav, form, [aria-roledescription="carousel"], .admin-dashboard';

const seen = new WeakSet<Element>();
const waiting = new Map<Element, Animation>();

function reveals() {
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        waiting.get(e.target)?.play();
        waiting.delete(e.target);
        io.unobserve(e.target);
      }
    },
    { rootMargin: '0px 0px -7% 0px' }
  );

  const prepare = (el: HTMLElement, frames: Keyframe[], duration: number, delay = 0) => {
    if (seen.has(el)) return;
    seen.add(el);
    const box = el.getBoundingClientRect();
    // What is already on the screen (or above it) stays as it is: nothing blinks.
    if (!box.height || box.top < innerHeight * 0.93) return;
    const style = getComputedStyle(el);
    if (style.transform !== 'none' || style.opacity !== '1' || style.position === 'absolute') return;
    const a = el.animate(frames, { duration, delay, easing: EASE, fill: 'backwards' });
    a.pause();
    a.onfinish = () => a.cancel();
    waiting.set(el, a);
    io.observe(el);
  };

  const scan = () => {
    const ok = (el: Element) => !el.closest(SKIP);
    document.querySelectorAll<HTMLElement>(GROUPS).forEach((grid) => {
      if (!ok(grid) || grid.parentElement?.closest('.grid')) return;
      const cols = getComputedStyle(grid).gridTemplateColumns.split(' ').length;
      [...grid.children].forEach((c, i) => {
        const el = c as HTMLElement;
        prepare(
          el,
          [{ opacity: 0, transform: 'translateY(34px) scale(.985)' }, { opacity: 1, transform: 'none' }],
          950,
          (i % Math.max(cols, 1)) * 80
        );
        // Its headings travel with the card, not on their own.
        el.querySelectorAll('h2, h2 ~ p').forEach((n) => seen.add(n));
      });
    });
    document.querySelectorAll<HTMLElement>(HEADS).forEach((h) => {
      if (ok(h))
        prepare(
          h,
          [
            { opacity: 0, transform: 'translateY(46px)', clipPath: 'inset(-10% -4% 100% -4%)' },
            { opacity: 1, transform: 'none', clipPath: 'inset(-10% -4% -20% -4%)' },
          ],
          1050
        );
    });
    document.querySelectorAll<HTMLElement>(TEXTS).forEach((p) => {
      if (ok(p)) prepare(p, [{ opacity: 0, transform: 'translateY(22px)' }, { opacity: 1, transform: 'none' }], 850, 90);
    });
  };

  // Pages change without a reload in these sites, so look again when the document changes.
  let queued = 0;
  const later = () => {
    if (queued) return;
    queued = window.setTimeout(() => { queued = 0; scan(); }, 120);
  };
  scan();
  new MutationObserver(later).observe(document.getElementById('root')!, { childList: true, subtree: true });
}

let started = false;
export function startMotion() {
  if (started || typeof window === 'undefined' || calm()) return;
  started = true;
  smoothScroll();
  // After React's first paint.
  requestAnimationFrame(() => requestAnimationFrame(reveals));
}

export { calm };
export { HeroVideo } from './HeroVideo';
