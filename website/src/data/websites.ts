// Website and web app services (GTM-WEBSITE-17, owner request 2 January 2027).
// AP Teacher Desk is the owner's own website. Never call it a customer, a
// school, an Everclass installation or a government site.
import type { Shot } from './home';

export const teacherDeskHref = 'https://www.aphighschools.in/';
export const websitesHref = '/school-websites/';
export const websiteWhatsapp = {
  href: 'https://wa.me/918885736702?text=Hello%2C%20I%20would%20like%20a%20website%20for%20my%20school.',
  label: 'WhatsApp us',
};

const caption = 'AP Teacher Desk, our own website. It is independent and not a government website.';

export const teacherDeskDesktop: Shot = {
  src: '/images/work/ap-teacher-desk-desktop.webp',
  width: 1280,
  height: 800,
  alt: 'AP Teacher Desk home page: dated government orders and notices in English and Telugu, beside a January 2027 calendar with last dates and school holidays.',
  caption,
  frame: 'browser',
  bar: 'AP Teacher Desk',
};

export const teacherDeskPhone: Shot = {
  src: '/images/work/ap-teacher-desk-phone.webp',
  width: 500,
  height: 974,
  alt: 'AP Teacher Desk on a phone: the latest orders in English and Telugu, with a menu along the bottom for home, orders, search, tools and pension.',
  caption,
  frame: 'phone',
};

// Homepage section
export const websitesPromo = {
  heading: 'We also build school websites',
  text: 'Need a website for your school, with or without Everclass ERP? We design and build those too. AP Teacher Desk, our own site for Andhra Pradesh teachers, is one you can open today.',
  link: { href: websitesHref, label: 'See school websites' },
};
