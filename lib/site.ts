export const siteConfig = {
  name: 'Soft Motion Studio',
  description: 'Motion design portfolio, conversion services, and AI subtitle generation for short-form video.',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
  email: 'hello@softmotion.studio',
  telegram: 'https://t.me/softmotion'
};

export const navItems = [
  { href: '/', label: 'Home' },
  { href: '/portfolio', label: 'Portfolio' },
  { href: '/subtitle-tool', label: 'AI Subtitles' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' }
];
