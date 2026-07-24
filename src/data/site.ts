// Site-wide configuration. Edit links + handles here in one place.

export const site = {
  name: 'Duke Music Collective',
  shortName: 'DMC',
  tagline: 'Bringing live music back to Duke.',
  description:
    'Duke Music Collective (DMC) is a student-run music club. We make it easy for anyone at Duke to play, hear, and be part of live music on campus, including Duke Music Day.',
  // Update once your custom domain is live:
  url: 'https://dukemusiccollective.org',
};

// Primary navigation
export const nav = [
  { label: 'Home', href: '/#about' },
  { label: 'Upcoming Events', href: '/events/#upcoming' },
  { label: 'Previous Events', href: '/events/#previous' },
  { label: 'Meet the Exec Team', href: '/exec/' },
  { label: 'Duke Music Day', href: '/duke-music-day/' },
];

// Social links. icon values map to inline SVGs in components/SocialLinks.astro.
export const socials = [
  { label: 'Instagram', handle: '@dukemusiccollective', href: 'https://www.instagram.com/dukemusiccollective/', icon: 'instagram' },
];
