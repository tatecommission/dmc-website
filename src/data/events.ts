// Past and upcoming DMC events.
//
// To add a photo: drop a file in  public/images/events/  (or wherever you
// keep event photos) and set `photo` to its path. Leave `photo` empty ('')
// for a styled placeholder — `photoLabel` customizes what that placeholder
// says (e.g. "Campus photo (Chapel)" instead of a generic showcase photo).

export interface DMCEvent {
  title: string;
  date: string;
  time?: string; // e.g. '8:30 – 10:30 PM'
  venue?: string;
  blurb?: string;
  photo: string;
  photoLabel?: string;
  status: 'upcoming' | 'past';
  // Optional "sign up to perform" link rendered inline at the end of the blurb.
  signup?: { label: string; url: string };
  // Optional button below the blurb (e.g. linking to the Duke Music Day page).
  cta?: { label: string; url: string; external?: boolean };
}

export const events: DMCEvent[] = [
  // ---------------------------------------------------------------- Upcoming
  {
    title: 'Back to School Live Music Showcase',
    date: 'September 3',
    time: '8:30 \u2013 10:30 PM',
    venue: 'Stancykz Music Bar',
    blurb:
      'Celebrate the start of the year with a high energy live music social event. Our showcases bring together student performers and audience members ranging from all corners of Duke.',
    signup: {
      label: 'Sign up to perform here',
      url: 'https://docs.google.com/forms/d/e/1FAIpQLSfceEItPcoQyRlWFBkZ9CJRKwE6cbVmgvxzmilwshV3TNPmCg/viewform?usp=header',
    },
    photo: '/images/festival_pics/throwback_thursday.jpg',
    status: 'upcoming',
  },
  {
    title: 'Welcome Social',
    date: 'September 10',
    time: '5:30 \u2013 6:30 PM',
    venue: 'WU & Devil\u2019s Krafthouse patio',
    blurb:
      'Join us for a short welcome presentation followed by a chill outdoor social with a DMC DJ outside of Kraft. We\u2019ll go over events for the semester and ways to get involved, all before opening it up to meet each other.',
    photo: '/images/festival_pics/hype-crowd.png',
    status: 'upcoming',
  },
  {
    title: 'Duke Music Day',
    date: 'September 18',
    time: '1 \u2013 9 PM',
    venue: 'All across campus',
    blurb:
      'Duke\u2019s first ever student run and student performed music festival, bringing together all music groups at Duke.',
    cta: { label: 'See the Duke Music Day page', url: '/duke-music-day/' },
    photo: '/images/festival_pics/dukemusicday_preview.jpg',
    photoLabel: 'Campus photo (Chapel)',
    status: 'upcoming',
  },

  // ----------------------------------------------------------------- Past
  { title: 'Valentines Night', date: 'Spring 2026', photo: '/images/festival_pics/valentines.JPEG', status: 'past' },
  { title: 'Battle of the Bands', date: 'Spring 2026', photo: '/images/festival_pics/battle_of_the_bands.PNG', status: 'past' },
  { title: 'Devines Night', date: 'Spring 2026', photo: '/images/festival_pics/devines_night.JPG', status: 'past' },
  { title: 'Throwback Thursday 2000s', date: 'Spring 2026', photo: '/images/festival_pics/throwback_thursday.jpg', status: 'past' },
];
