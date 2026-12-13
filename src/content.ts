import { IMAGES } from '@/imageAssets';

export const WHATSAPP_NUMBER = '5493413511365';
export const WHATSAPP_NUMBER_2 = '5493413040747';

export const CONTACT = {
  whatsapp: '+54 9 3413 51-1365',
  whatsapp2: '+54 9 3413 04-0747',
  instagram: 'https://www.instagram.com/svslaser/',
  location: 'Villa Constitución, Santa Fe, Argentina',
  schedules: [{ days: 'Lunes a viernes', hours: '15:00 a 20:00' }],
  email: 'svslaser.vc@gmail.com',
};

/** Construye el enlace a WhatsApp con un mensaje precargado. */
export function whatsappLink(message: string, number = WHATSAPP_NUMBER): string {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export const NAV_LINKS = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Trabajos', href: '#trabajos' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Contacto', href: '#contacto' },
];

export const HERO = {
  eyebrow: 'Tecnología láser',
  title: 'Precisión que se ve en cada detalle',
  description:
    'SVSLASER ofrece servicios de tecnología láser con terminación de calidad y atención personalizada.',
  primaryCta: 'Solicitar presupuesto',
  secondaryCta: 'Ver nuestros trabajos',
};

export interface Service {
  name: string;
  description: string;
  benefit: string;
  image: (typeof IMAGES.services)[number];
  imageAlt: string;
}

/** Servicios disponibles. */
export const SERVICES: Service[] = [
  {
    name: 'Piezas personalizadas',
    description: 'Corte y grabado láser para regalos y objetos personalizados.',
    benefit: 'Atención personalizada y terminación cuidada.',
    image: IMAGES.services[0],
    imageAlt: 'Piezas personalizadas de madera cortadas y grabadas con láser',
  },
  {
    name: 'Diseños decorativos',
    description: 'Piezas decorativas y diseños especiales trabajados en madera.',
    benefit: 'Atención personalizada y terminación cuidada.',
    image: IMAGES.services[1],
    imageAlt: 'Trabajos decorativos cortados en madera con tecnología láser',
  },
  {
    name: 'Grabados personalizados',
    description: 'Grabados láser para mates, recuerdos y objetos personales.',
    benefit: 'Atención personalizada y terminación cuidada.',
    image: IMAGES.services[2],
    imageAlt: 'Mate personalizado con grabado láser',
  },
];

export interface GalleryItem {
  src: string;
  srcSet: string;
  sizes: string;
  width: number;
  height: number;
  alt: string;
  tall?: boolean;
}

/** Galería de trabajos. */
export const GALLERY: GalleryItem[] = IMAGES.gallery.map((image) => ({
  ...image,
  tall: image.height / image.width > 1.35,
}));

export const ABOUT = {
  title: 'Sobre nosotros',
  paragraphs: [
    'SVSLASER ofrece servicios de tecnología láser con atención personalizada.',
    'Cada trabajo se realiza con foco en la calidad, la precisión y la atención al detalle.',
  ],
};

/**
 * DIFERENCIALES — puntos que destacan al negocio.
 * Solo afirmá capacidades ya confirmadas.
 */
export const DIFFERENTIALS = [
  {
    title: 'Calidad de terminación',
    description: 'Detalle del estándar de terminación del trabajo.'
  },
  {
    title: 'Precisión',
    description: 'Detalle del nivel de precisión del equipo y el proceso.'
  },
  {
    title: 'Atención personalizada',
    description: 'Acompañamiento al cliente durante el proyecto.'
  },
  {
    title: 'Cumplimiento de plazos',
    description: 'Compromiso con los tiempos de entrega acordados.'
  },
  {
    title: 'Tecnología y equipamiento',
    description: 'Tecnología y equipamiento utilizados en cada trabajo.'
  },
];

export const CTA = {
  title: '¿Tenés un proyecto en mente?',
  description:
    'Contanos qué necesitás y te respondemos con un presupuesto sin compromiso.',
  primaryCta: 'Solicitar presupuesto',
  whatsappCta: 'Escribinos por WhatsApp',
};

export const FOOTER = {
  legal: '',
  copyright: `© ${new Date().getFullYear()} SVSLASER. Todos los derechos reservados.`,
};
