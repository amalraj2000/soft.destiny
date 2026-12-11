// Central company info — edit here and it updates the whole site.
export const site = {
  name: 'softDestiny',
  tagline: 'Innovative Software Solutions',
  location: 'Kozhikode, Kerala, India',
  email: 'softdestiny640@gmail.com',
  // WhatsApp number with country code, digits only (e.g. '919876543210'). Leave '' to hide the chat button.
  whatsapp: '919544437950',
  phone: '+91 95444 37950',
  phoneHref: 'tel:+919544437950',
  social: {
    youtube: 'https://www.youtube.com/@softdestiny-p2r',
    facebook: 'https://www.facebook.com/profile.php?id=61596414433966',
    instagram: 'https://www.instagram.com/softd.estiny/',
  },
  hours: [
    { days: 'Monday – Friday', time: '9:30 AM – 6:30 PM IST' },
    { days: 'Saturday', time: '10:00 AM – 2:00 PM IST' },
    { days: 'Sunday', time: 'Closed' },
  ],
}

export const waLink = (msg) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(msg)}`

export const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/works', label: 'Our Works' },
  { to: '/internships', label: 'Internships' },
  { to: '/projects', label: 'Student Projects' },
  { to: '/tools', label: 'Free Tools' },
  { to: '/blog', label: 'Blog' },
  { to: '/contact', label: 'Contact Us' },
]
