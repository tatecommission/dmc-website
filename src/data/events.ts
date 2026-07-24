// Past and upcoming DMC events.
//
// To add a photo: drop a file in  public/images/events/  and set
// `photo` to its path. Leave `photo` empty ('') for a styled placeholder.

export interface DMCEvent {
  title: string;
  date: string;
  venue: string;
  blurb: string;
  photo: string;
  status: 'upcoming' | 'past';
}

export const events: DMCEvent[] = [
  {
    title: 'Open Mic Night',
    date: 'Fall 2025',
    venue: 'The Coffeehouse',
    blurb: 'A relaxed night of student performers, some of them experienced musicians and others just playing their first set in front of a crowd.',
    photo: '/images/festival_pics/purple-singer.png',
    status: 'past',
  },
  {
    title: 'DMC x Small Town Records Showcase',
    date: 'Fall 2025',
    venue: 'Baldwin Auditorium',
    blurb: 'A wonderful showcase of student bands and solo acts. All put together with the help of Duke’s student-run record label, Small Town Records.',
    photo: '/images/festival_pics/bw-guitarists.png',
    status: 'past',
  },
  {
    title: 'Music on the Quad',
    date: 'Spring 2026',
    venue: 'Abele Quad',
    blurb: 'A lovely outdoor afternoon right in the middle of campus, offering great tunes to anyone who walks by.',
    photo: '/images/festival_pics/green-guitarist.png',
    status: 'past',
  },
];
