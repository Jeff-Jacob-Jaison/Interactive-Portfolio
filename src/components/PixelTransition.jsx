import { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import './PixelTransition.css';

function PixelTransition({
  firstContent,
  secondContent,
  gridSize = 7,
  pixelColor = 'currentColor',
  animationStepDuration = 0.38,
  once = false,
  aspectRatio = '100%',
  className = '',
  style = {}
}) {
  const containerRef = useRef(null);
  const pixelGridRef = useRef(null);
  const activeRef = useRef(null);
  const delayedCallRef = useRef(null);

  const [isActive, setIsActive] = useState(false);

  const isTouchDevice =
    'ontouchstart' in window || navigator.maxTouchPoints > 0 || window.matchMedia('(pointer: coarse)').matches;

  useEffect(() => {
    const pixelGridEl = pixelGridRef.current;
    const containerEl = containerRef.current;
    if (!pixelGridEl || !containerEl) return;

    let resizeObserver;

    const createGrid = () => {
      pixelGridEl.innerHTML = '';
      const { clientWidth, clientHeight } = containerEl;
      if (clientWidth === 0 || clientHeight === 0) return;

      const size = Math.ceil(clientWidth / gridSize) + 1;
      const columns = Math.ceil(clientWidth / size);
      const rows = Math.ceil(clientHeight / size);

      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < columns; col++) {
          const pixel = document.createElement('div');
          pixel.classList.add('pixelated-image-card__pixel');
          pixel.style.backgroundColor = pixelColor;

          pixel.style.width = `${size}px`;
          pixel.style.height = `${size}px`;
          pixel.style.left = `${col * size}px`;
          pixel.style.top = `${row * size}px`;
          pixelGridEl.appendChild(pixel);
        }
      }
    };

    createGrid();

    resizeObserver = new ResizeObserver(() => {
      createGrid();
    });

    resizeObserver.observe(containerEl);

    return () => {
      resizeObserver.disconnect();
    };
  }, [gridSize, pixelColor]);

  const animatePixels = activate => {
    setIsActive(activate);

    const pixelGridEl = pixelGridRef.current;
    const activeEl = activeRef.current;
    if (!pixelGridEl || !activeEl) return;

    const defaultEl = containerRef.current?.querySelector('.pixelated-image-card__default');
    const pixels = pixelGridEl.querySelectorAll('.pixelated-image-card__pixel');

    gsap.killTweensOf(pixels);
    gsap.killTweensOf(activeEl);
    if (defaultEl) gsap.killTweensOf(defaultEl);
    if (delayedCallRef.current) delayedCallRef.current.kill();

    // Ensure pixels are hidden immediately on any new trigger
    gsap.set(pixels, { display: 'none', opacity: 0 });

    // ── DEACTIVATE: simple crossfade back to default ──────────────────
    if (!activate) {
      if (defaultEl) {
        defaultEl.style.display = 'block';
        gsap.fromTo(defaultEl, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: 'power2.out' });
      }
      gsap.to(activeEl, {
        opacity: 0,
        duration: 0.25,
        ease: 'power2.in',
        onComplete: () => gsap.set(activeEl, { display: 'none', opacity: 0 })
      });
      return;
    }

    // ── ACTIVATE: full pixel reveal ────────────────────────────────────
    if (!pixels.length) return;

    const totalPixels = pixels.length;
    const pixelFade   = 0.12;
    const staggerEach = animationStepDuration / totalPixels;
    const totalCoverTime = animationStepDuration + pixelFade;

    const incoming = activeEl;
    const outgoing = defaultEl;

    if (incoming) {
      incoming.style.display = 'block';
      incoming.style.pointerEvents = 'none';
      gsap.set(incoming, { opacity: 0 });
    }

    // Phase 1: pixels fade in with stagger
    gsap.set(pixels, { display: 'block', opacity: 0 });
    gsap.to(pixels, {
      opacity: 1,
      duration: pixelFade,
      ease: 'power1.inOut',
      stagger: { each: staggerEach, from: 'random', ease: 'power2.in' }
    });

    // Content crossfades hidden behind pixels
    const xfadeDuration = totalCoverTime * 0.75;
    const xfadeDelay    = totalCoverTime * 0.15;
    if (outgoing) gsap.to(outgoing, { opacity: 0, duration: xfadeDuration, delay: xfadeDelay, ease: 'power1.in' });
    if (incoming) gsap.to(incoming, { opacity: 1, duration: xfadeDuration, delay: xfadeDelay, ease: 'power1.in' });

    // Phase 2: pixels dissolve — content is already fully swapped
    delayedCallRef.current = gsap.delayedCall(totalCoverTime, () => {
      if (outgoing) gsap.set(outgoing, { opacity: 0, display: 'none' });
      if (incoming) gsap.set(incoming, { opacity: 1 });

      gsap.to(pixels, {
        opacity: 0,
        duration: pixelFade,
        ease: 'power1.inOut',
        stagger: { each: staggerEach, from: 'random', ease: 'power2.out' },
        onComplete: () => gsap.set(pixels, { display: 'none', opacity: 0 })
      });
    });
  };


  const handleEnter = () => {
    if (!isActive) animatePixels(true);
  };
  const handleLeave = () => {
    if (isActive && !once) animatePixels(false);
  };
  const handleClick = () => {
    if (!isActive) animatePixels(true);
    else if (isActive && !once) animatePixels(false);
  };

  return (
    <div
      ref={containerRef}
      className={`pixelated-image-card ${className}`}
      style={style}
      onMouseEnter={!isTouchDevice ? handleEnter : undefined}
      onMouseLeave={!isTouchDevice ? handleLeave : undefined}
      onClick={isTouchDevice ? handleClick : undefined}
      onFocus={!isTouchDevice ? handleEnter : undefined}
      onBlur={!isTouchDevice ? handleLeave : undefined}
      tabIndex={0}
    >
      <div style={{ paddingTop: aspectRatio }} />
      <div className="pixelated-image-card__default" aria-hidden={isActive}>
        {firstContent}
      </div>
      <div className="pixelated-image-card__active" ref={activeRef} aria-hidden={!isActive}>
        {secondContent}
      </div>
      <div className="pixelated-image-card__pixels" ref={pixelGridRef} />
    </div>
  );
}

export default PixelTransition;
