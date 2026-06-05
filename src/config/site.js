export const site = {
  name: 'Freedom Biz Club',
  tagline: 'Offline to Online Digitization Coach',
  description:
    'Take your local business from offline to online — without the overwhelm. Hands-on coaching for shop owners, service providers, and traditional SMEs.',
  url: 'https://freedombizclub.com',
  location: 'Kerala · India',
  email: 'info@freedombizclub.com',
  phone: '+916235334049',
  phoneDisplay: '+91 6235334049',
  whatsappMessage:
    'Hi! I found your website and would like to book a free strategy call for my business.',
  heroImage: '/naheem.jpg',
  stats: { label: 'Avg. lead growth', value: '+87%', sub: 'in first 90 days' },
  highlights: ['No tech jargon', '1-on-1 coaching', 'Results in 30 days'],
}

export const services = [
  {
    icon: '🌐',
    title: 'Website & Online Presence',
    description:
      'Get a professional, mobile-friendly website that turns visitors into paying customers.',
  },
  {
    icon: '🛒',
    title: 'E-commerce Setup',
    description:
      "Sell your products or services online with a store that's easy to manage and grow.",
  },
  {
    icon: '📍',
    title: 'Google & Local SEO',
    description:
      'Show up when your customers search nearby — Google Maps, reviews, local rankings.',
  },
  {
    icon: '📱',
    title: 'Social Media Coaching',
    description:
      'Build a content rhythm on Instagram, Facebook & WhatsApp Business that actually converts.',
  },
  {
    icon: '⚡',
    title: 'Automation & CRM',
    description:
      'Save hours every week with simple tools for bookings, messages and follow-ups.',
  },
  {
    icon: '📊',
    title: 'Analytics & Growth',
    description:
      'Understand your numbers and make confident decisions backed by real data.',
  },
]

export const steps = [
  {
    num: '01',
    title: 'Discovery Call',
    description:
      'We map your business, your customers, and the fastest digital wins.',
  },
  {
    num: '02',
    title: 'Custom Roadmap',
    description:
      'You get a clear, prioritized plan — no guesswork, no overwhelm.',
  },
  {
    num: '03',
    title: 'Hands-on Coaching',
    description:
      'Weekly sessions where we build, launch, and refine together.',
  },
  {
    num: '04',
    title: 'Growth & Autonomy',
    description:
      'You leave with skills, systems, and customers coming in consistently.',
  },
]

export const testimonials = [
  {
    quote:
      'Within two months we went from zero online orders to 40+ a week. The coaching made it feel doable.',
    name: 'Maria Lopez',
    role: 'Owner, La Bonita Bakery',
  },
  {
    quote:
      "I finally understand my own website and Instagram. No more depending on agencies that don't get my business.",
    name: 'Daniel Reyes',
    role: 'Founder, Reyes Auto Repair',
  },
  {
    quote:
      'The Google Maps optimization alone brought in 18 new clients in the first month. Worth every cent.',
    name: 'Aïcha Benali',
    role: 'Director, Benali Wellness Spa',
  },
]

export const navLinks = [
  { href: '#mentor', label: 'About' },
  { href: '#services', label: 'Services' },
  { href: '#process', label: 'Process' },
  { href: '#results', label: 'Results' },
  { href: '#book', label: 'Book a Call' },
]

export const timeSlots = ['09:00am', '10:00am', '11:00am', '2:00pm', '3:00pm', '4:00pm', '5:00pm']

export function whatsappUrl(message = site.whatsappMessage) {
  return `https://wa.me/${site.phone.replace('+', '')}?text=${encodeURIComponent(message)}`
}

export function telUrl() {
  return `tel:${site.phone}`
}

export function mailUrl(subject = 'Strategy Call Inquiry') {
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}`
}
