export default function HeroIntro() {
  return (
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
    </div>
  );
}
