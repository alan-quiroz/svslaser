export const WHATSAPP_NUMBER = '5493413511365';

export const CONTACT = {
  whatsapp: '+54 9 3413 51-1365',
  instagram: 'https://instagram.com/[dato-pendiente]',
  location: 'Villa Constitución, Santa Fe, Argentina',
  schedules: [{ days: 'Lunes a viernes', hours: '15:00 a 20:00' }],
  email: 'Pendiente',
};

/** Construye el enlace a WhatsApp con un mensaje precargado. */
export function whatsappLink(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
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
  image: string;
  imageAlt: string;
}

/** Servicios disponibles. */
export const SERVICES: Service[] = [
  {
    name: 'Servicio 1',
    description: 'Servicios de tecnología láser para proyectos personalizados.',
    benefit: 'Atención personalizada y terminación cuidada.',
    image:
      'https://images.pexels.com/photos/7254428/pexels-photo-7254428.jpeg?auto=compress&cs=tinysrgb&w=900',
    imageAlt: 'Máquina láser trabajando sobre una pieza de madera',
  },
  {
    name: 'Servicio 2',
    description: 'Servicios de tecnología láser para proyectos personalizados.',
    benefit: 'Atención personalizada y terminación cuidada.',
    image:
      'https://images.pexels.com/photos/7254410/pexels-photo-7254410.jpeg?auto=compress&cs=tinysrgb&w=900',
    imageAlt: 'Máquina de grabado láser en funcionamiento',
  },
  {
    name: 'Servicio 3',
    description: 'Servicios de tecnología láser para proyectos personalizados.',
    benefit: 'Atención personalizada y terminación cuidada.',
    image:
      'https://images.pexels.com/photos/7254420/pexels-photo-7254420.jpeg?auto=compress&cs=tinysrgb&w=900',
    imageAlt: 'Grabadora láser de precisión enfocando una superficie',
  },
];

export interface GalleryItem {
  src: string;
  alt: string;
  /** Alto relativo para la grilla tipo masonry: 1 = normal, 2 = más alta. */
  tall?: boolean;
}

/** Galería de trabajos. */
export const GALLERY: GalleryItem[] = [
  {
    src: 'https://images.pexels.com/photos/7254410/pexels-photo-7254410.jpeg?auto=compress&cs=tinysrgb&w=900',
    alt: 'Imagen de referencia de un trabajo de tecnología láser',
  },
  {
    src: 'https://images.pexels.com/photos/29988985/pexels-photo-29988985.jpeg?auto=compress&cs=tinysrgb&w=900',
    alt: 'Imagen de archivo de referencia — reemplazar por foto real del trabajo',
    tall: true,
  },
  {
    src: 'https://images.pexels.com/photos/7254467/pexels-photo-7254467.jpeg?auto=compress&cs=tinysrgb&w=900',
    alt: 'Imagen de archivo de referencia — reemplazar por foto real del trabajo',
  },
  {
    src: 'https://images.pexels.com/photos/13625514/pexels-photo-13625514.jpeg?auto=compress&cs=tinysrgb&w=900',
    alt: 'Imagen de archivo de referencia — reemplazar por foto real del trabajo',
    tall: true,
  },
  {
    src: 'https://images.pexels.com/photos/7254419/pexels-photo-7254419.jpeg?auto=compress&cs=tinysrgb&w=900',
    alt: 'Imagen de archivo de referencia — reemplazar por foto real del trabajo',
  },
  {
    src: 'https://images.pexels.com/photos/30983996/pexels-photo-30983996.jpeg?auto=compress&cs=tinysrgb&w=900',
    alt: 'Imagen de archivo de referencia — reemplazar por foto real del trabajo',
    tall: true,
  },
  {
    src: 'https://images.pexels.com/photos/7254457/pexels-photo-7254457.jpeg?auto=compress&cs=tinysrgb&w=900',
    alt: 'Imagen de archivo de referencia — reemplazar por foto real del trabajo',
  },
  {
    src: 'https://images.pexels.com/photos/29988988/pexels-photo-29988988.jpeg?auto=compress&cs=tinysrgb&w=900',
    alt: 'Imagen de archivo de referencia — reemplazar por foto real del trabajo',
  },
];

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
