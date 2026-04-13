import { getPermalink, getBlogPermalink, getAsset } from './utils/permalinks';

export const headerData = {
  links: [
    {
      text: 'Services',
      href: getPermalink('/#services'),
    },
    {
      text: 'About',
      href: getPermalink('/about'),
    },
    {
      text: 'Contact',
      href: getPermalink('/contact'),
    },
  ],
  actions: [
    { 
      text: 'Get Started', 
      href: getPermalink('/contact'),
    }
  ],
};

export const footerData = {
  links: [
    {
      title: 'Services',
      links: [
        { text: 'Managed Skippy Hosting', href: '#' },
        { text: 'Consulting & Development', href: '#' },
        { text: 'Maddie — Companion for Seniors', href: '#' },
      ],
    },
    {
      title: 'Company',
      links: [
        { text: 'About Us', href: getPermalink('/about') },
        { text: 'Contact', href: getPermalink('/contact') },
        { text: 'Careers', href: '#' },
      ],
    },
  ],
  secondaryLinks: [
    { text: 'Terms', href: getPermalink('/terms') },
    { text: 'Privacy Policy', href: getPermalink('/privacy') },
  ],
  socialLinks: [
    { ariaLabel: 'Github', icon: 'tabler:brand-github', href: 'https://github.com/daxfoundation' },
  ],
  footNote: `
    <span class="text-sm">Part of the <a class="text-blue-600 underline dark:text-muted" href="https://daxfoundation.org">DAX Foundation</a> ecosystem. Every paid service funds free access for those who can't afford it.</span>
  `,
};
