export interface ResponsiveImage {
  src: string;
  srcSet: string;
  sizes: string;
  width: number;
  height: number;
}

function responsiveImage(small: string, original: string, width: number, height: number, smallWidth: number, sizes: string): ResponsiveImage {
  return { src: original, srcSet: `${small} ${smallWidth}w, ${original} ${width}w`, sizes, width, height };
}

export const IMAGES = {
  hero: responsiveImage('/images/optimized/hero-piezas-personalizadas-640.avif', '/images/WhatsApp%20Image%202026-12-13%20at%2018.29.25%20(1).avif', 1600, 1200, 640, '(min-width: 1024px) 50vw, 100vw'),
  about: responsiveImage('/images/optimized/nosotros-mate-grabado-640.avif', '/images/WhatsApp%20Image%202026-12-13%20at%2018.29.26.avif', 1600, 1200, 640, '(min-width: 1024px) 50vw, 100vw'),
  services: [
    responsiveImage('/images/optimized/servicio-piezas-personalizadas-480.avif', '/images/WhatsApp%20Image%202026-12-13%20at%2018.29.20%20(1).avif', 1600, 1200, 480, '(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw'),
    responsiveImage('/images/optimized/servicio-corte-decorativo-480.avif', '/images/WhatsApp%20Image%202026-12-13%20at%2018.29.20.avif', 1468, 1554, 480, '(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw'),
    responsiveImage('/images/optimized/servicio-mate-480.avif', '/images/WhatsApp%20Image%202026-12-13%20at%2018.29.26.avif', 1600, 1200, 480, '(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw'),
  ],
  gallery: [
    { ...responsiveImage('/images/optimized/galeria-medallon-religioso-480.avif', '/images/WhatsApp%20Image%202026-12-13%20at%2018.29.19%20(1)%20(1).avif', 1200, 1600, 480, '(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 50vw'), alt: 'Medallón circular grabado sobre madera' },
    { ...responsiveImage('/images/optimized/galeria-emblema-moto-480.avif', '/images/WhatsApp%20Image%202026-12-13%20at%2018.29.19.avif', 1200, 1600, 480, '(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 50vw'), alt: 'Emblema de motocicleta cortado y grabado en madera' },
    { ...responsiveImage('/images/optimized/galeria-adornos-madera-480.avif', '/images/WhatsApp%20Image%202026-12-13%20at%2018.29.21%20(1).avif', 900, 1600, 480, '(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 50vw'), alt: 'Adornos decorativos personalizados en madera' },
    { ...responsiveImage('/images/optimized/galeria-crucifijo-480.avif', '/images/WhatsApp%20Image%202026-12-13%20at%2018.29.21%20(2).avif', 900, 1600, 480, '(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 50vw'), alt: 'Pieza religiosa de madera trabajada con láser' },
    { ...responsiveImage('/images/optimized/galeria-medalla-grabada-480.avif', '/images/WhatsApp%20Image%202026-12-13%20at%2018.29.21.avif', 900, 1600, 480, '(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 50vw'), alt: 'Medalla religiosa grabada en madera' },
    { ...responsiveImage('/images/optimized/galeria-billetera-personalizada-480.avif', '/images/WhatsApp%20Image%202026-12-13%20at%2018.29.23%20(1).avif', 901, 1600, 480, '(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 50vw'), alt: 'Billetera personalizada con retrato grabado' },
    { ...responsiveImage('/images/optimized/galeria-flores-lineales-480.avif', '/images/WhatsApp%20Image%202026-12-13%20at%2018.29.23%20(2).avif', 1200, 1600, 480, '(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 50vw'), alt: 'Diseños florales de línea para grabado' },
    { ...responsiveImage('/images/optimized/galeria-frase-decorativa-480.avif', '/images/WhatsApp%20Image%202026-12-13%20at%2018.29.23%20(3).avif', 1200, 1600, 480, '(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 50vw'), alt: 'Frase decorativa personalizada' },
    { ...responsiveImage('/images/optimized/galeria-billetera-grabada-480.avif', '/images/WhatsApp%20Image%202026-12-13%20at%2018.29.23.avif', 901, 1600, 480, '(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 50vw'), alt: 'Billetera de cuero con grabado personalizado' },
    { ...responsiveImage('/images/optimized/galeria-florales-multipanel-480.avif', '/images/WhatsApp%20Image%202026-12-13%20at%2018.29.24%20(1).avif', 1200, 1600, 480, '(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 50vw'), alt: 'Diseños florales decorativos en paneles' },
    { ...responsiveImage('/images/optimized/galeria-botanica-hogar-480.avif', '/images/WhatsApp%20Image%202026-12-13%20at%2018.29.24%20(2).avif', 1200, 1600, 480, '(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 50vw'), alt: 'Diseño botánico decorativo para el hogar' },
    { ...responsiveImage('/images/optimized/galeria-rostros-florales-480.avif', '/images/WhatsApp%20Image%202026-12-13%20at%2018.29.24.avif', 1200, 1600, 480, '(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 50vw'), alt: 'Ilustraciones decorativas de rostros y flores' },
    { ...responsiveImage('/images/optimized/galeria-silueta-iluminada-480.avif', '/images/WhatsApp%20Image%202026-12-13%20at%2018.29.25%20(2).avif', 1200, 1600, 480, '(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 50vw'), alt: 'Silueta decorativa calada con iluminación de color' },
    { ...responsiveImage('/images/optimized/galeria-monedas-grabadas-480.avif', '/images/WhatsApp%20Image%202026-12-13%20at%2018.29.26%20(1).avif', 899, 1599, 480, '(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 50vw'), alt: 'Monedas de madera con retratos grabados' },
    { ...responsiveImage('/images/optimized/galeria-mate-grabado-480.avif', '/images/WhatsApp%20Image%202026-12-13%20at%2018.29.25%20(3).avif', 1200, 1600, 480, '(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 50vw'), alt: 'Mate de madera personalizado con grabado' },
    { ...responsiveImage('/images/optimized/galeria-frase-motivacional-480.avif', '/images/WhatsApp%20Image%202026-12-13%20at%2018.29.25.avif', 1200, 1600, 480, '(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 50vw'), alt: 'Diseño tipográfico grabado con frase motivacional' },
  ],
} as const;
