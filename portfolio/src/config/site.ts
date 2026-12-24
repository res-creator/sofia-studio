/** Everything about you that appears on the site lives here. */
export const site = {
  name: 'Tatiana Lukianenko',
  title: 'Tatiana Lukianenko, independent digital designer',
  description:
    'Independent designer of online shops, websites and brand identities. Each project starts from one idea and carries it from the first screen to checkout.',
  /** Leave a field empty and its link disappears from the site. */
  links: {
    upwork: 'https://www.upwork.com/freelancers/~010e35f3678f924d4f',
    behance: 'https://www.behance.net/c6112376',
    linkedin: '',
    email: '',
  },
};

export const contacts = [
  { label: 'Upwork', href: site.links.upwork, note: 'Best for new projects' },
  { label: 'Behance', href: site.links.behance, note: 'More work' },
  { label: 'LinkedIn', href: site.links.linkedin, note: '' },
  { label: 'Email', href: site.links.email && `mailto:${site.links.email}`, note: site.links.email },
].filter((c) => c.href);
