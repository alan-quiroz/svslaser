import { useEffect } from 'react';
import { createPortal } from 'react-dom';

export default function HeroIntro() {
  useEffect(() => {
    const timer = window.setTimeout(() => {
      document.documentElement.classList.add('hero-intro-finished');
    }, 4300);
    return () => window.clearTimeout(timer);
  }, []);

  if (typeof document === 'undefined' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return null;
  }

  return createPortal(
    <div className="hero-intro" aria-hidden="true">
      <div className="hero-intro__atmosphere" />
      <div className="hero-intro__scan" />
      <div className="hero-intro__flash" />
      <div className="hero-intro__particles">
        {Array.from({ length: 9 }, (_, index) => (
          <span className="hero-intro__particle" key={index} />
        ))}
      </div>
      <div className="hero-intro__identity">
        <p className="hero-intro__eyebrow">Precisión · Tecnología láser</p>
        <p className="hero-intro__wordmark">
          SVS<span>LASER</span>
        </p>
        <span className="hero-intro__rule" />
      </div>
    </div>,
    document.body,
  );
}
