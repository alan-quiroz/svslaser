import type { ResponsiveImage } from '@/imageAssets';

interface Props {
  image: ResponsiveImage & { alt: string };
}

export default function HeroProductVisual({ image }: Props) {
  return (
    <figure className="hero-product-visual" aria-label={image.alt}>
      <img
        src={image.src}
        srcSet={image.srcSet}
        sizes={image.sizes}
        width={image.width}
        height={image.height}
        alt={image.alt}
        className="hero-product-visual__image"
        loading="eager"
        fetchPriority="high"
        decoding="async"
      />
      <div className="hero-product-visual__mobile-effects" aria-hidden="true">
        <div className="hero-product-visual__side-light" />
        <div className="hero-product-visual__scan-track">
          <div className="hero-product-visual__scan-glow" />
          <div className="hero-product-visual__laser" />
        </div>
        <div className="hero-product-visual__rebuild-grid" />
        <div className="hero-product-visual__rebuild-traces">
          <span />
          <span />
          <span />
          <span />
        </div>
        <div className="hero-product-visual__particles">
          {Array.from({ length: 7 }, (_, index) => (
            <span key={index} />
          ))}
        </div>
        <div className="hero-product-visual__warmth" />
      </div>
    </figure>
  );
}
