import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

const MOBILE_QUERY = '(max-width: 640px)';
const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';
const INTRO_MS = 3600;

export default function HeroMobileIntro() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const mobile = window.matchMedia(MOBILE_QUERY);
    const reducedMotion = window.matchMedia(REDUCED_MOTION_QUERY);
    const update = () => setEnabled(mobile.matches && !reducedMotion.matches);

    update();
    mobile.addEventListener('change', update);
    reducedMotion.addEventListener('change', update);
    return () => {
      mobile.removeEventListener('change', update);
      reducedMotion.removeEventListener('change', update);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const timer = window.setTimeout(() => setEnabled(false), INTRO_MS);
    return () => window.clearTimeout(timer);
  }, [enabled]);

  if (!enabled || typeof document === 'undefined') return null;

  return createPortal(
    <div className="mobile-hero-intro" aria-hidden="true">
      <div className="mobile-hero-intro__light" />
      <div className="mobile-hero-intro__beam" />
      <div className="mobile-hero-intro__particles">
        {Array.from({ length: 6 }, (_, index) => (
          <span key={index} />
        ))}
      </div>
      <div className="mobile-hero-intro__brand">
        <span>Precisión · Tecnología láser</span>
        <strong>SVS<span>LASER</span></strong>
        <i />
      </div>
      <div className="mobile-hero-intro__dissolve" />
    </div>,
    document.body,
  );
}
