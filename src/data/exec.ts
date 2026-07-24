// Executive board data.
//
// ⚠️  BIOS ARE VERBATIM — do not edit the `bio` text.
//
// To add a headshot: drop a file in  public/images/exec/  and set the
// `photo` field to its path (e.g. '/images/exec/pallavi.jpg').
// Leave `photo` as an empty string to show the styled placeholder.
// Recommended image: square, at least 800×800px, .jpg or .png.

export interface Exec {
  name: string;
  role: string;
  hometown: string;
  year: string;
  artists: string[];
  artistsLabel: string; // "Favorite Artists" vs "Favorite Bands", as given
  bio: string;
  photo: string; // '' => placeholder
}

export const execs: Exec[] = [
  {
    name: 'Pallavi Bhargava',
    role: 'President',
    hometown: 'Bethesda, MD',
    year: 'Junior',
    artistsLabel: 'Favorite Artists',
    artists: ['Oasis', 'Radiohead'],
    bio: 'Pallavi Bhargava is a double major in Computer Science and Public Policy. Before coming to Duke, she performed with the Washington National Opera at the Kennedy Center and led her high school a cappella group. She founded DMC to increase live music on campus and make it easy to participate in music at Duke without an extensive time commitment.',
    photo: '/images/headshots/pallavi.png',
  },
  {
    name: 'Eleanor Livings',
    role: 'Marketing Manager',
    hometown: 'NYC',
    year: 'Junior',
    artistsLabel: 'Favorite Artists',
    artists: ['Lizzy McAlpine', 'Maggie Rogers'],
    bio: 'Eleanor Livings is a Psychology major and Music minor, pursuing an Innovation & Entrepreneurship certificate. She has been singing and writing music her entire life and loves live music of all kinds, especially indie-pop. She is a member of the a cappella group Duke Out of the Blue and is excited to help bring more live music back to campus through DMC.',
    photo: '/images/headshots/eleanor.png',
  },
  {
    name: 'Hana Hafeez',
    role: 'VP of Development',
    hometown: 'Atlanta, GA',
    year: 'Junior',
    artistsLabel: 'Favorite Artists',
    artists: ['Ariana Grande', 'Lorde'],
    bio: 'Hana Hafeez is a Public Policy major with minors in Music and Evolutionary Anthropology. She has been singing and playing piano since she was young and is a member of Duke\u2019s a cappella group, Out of the Blue (check out their new album, As We Are!). She is excited to help kickstart DMC and create more opportunities for students to perform and share their music at Duke.',
    photo: '/images/headshots/hana.png',
  },
  {
    name: 'Egan Barzilay',
    role: 'Co-VP of Production',
    hometown: 'East Hampton, NY',
    year: 'Junior',
    artistsLabel: 'Favorite Bands',
    artists: ['Winyah', 'Mako Road'],
    bio: 'Egan Barzilay is a Computer Science major at Duke University with a strong passion for music. He has been playing the saxophone for over five years and the guitar for two, drawing inspiration from a wide range of genres from bluegrass and indie rock to EDM. Egan is excited to be part of the Duke Music Collective\u2019s mission to bring live music back to campus.',
    photo: '/images/headshots/egan.png',
  },
  {
    name: 'Jeffrey Bohrer',
    role: 'Co-VP of Production',
    hometown: 'Guayaquil, ECU',
    year: 'Junior',
    artistsLabel: 'Favorite Artists',
    artists: ['Car Seat Headrest', 'The Front Bottoms'],
    bio: 'Jeffrey Bohrer is a Statistics and Chemistry major at Duke University. He has been playing guitar for over five years and is a big fan of indie rock, post-punk, and experimental \u201Cbeeps and boops.\u201D Recently, he\u2019s gotten especially into goblincore, a niche genre you should definitely check out. He is excited to be part of DMC\u2019s mission to create more opportunities for music and creative expression within the Duke community.',
    photo: '/images/headshots/jeffrey.png',
  },
  {
    name: 'JP Goodwin',
    role: 'VP of Industry Relations',
    hometown: 'Charlotte, NC',
    year: 'Junior',
    artistsLabel: 'Favorite Artists',
    artists: ['Keith Whitley', 'Art Blakey'],
    bio: 'JP Goodwin is a Public Policy major at Duke University. He loves all things classic rock, jazz, country, and everything in between, especially when it\u2019s live. He has been playing drum set for over ten years and is excited to share his passion for music by helping bring more live performances and musical opportunities to campus through DMC.',
    photo: '/images/headshots/jp.png',
  },
  {
    name: 'Sam Dillon',
    role: 'VP of External Engagement & Equipment',
    hometown: 'Houston, TX',
    year: 'Junior',
    artistsLabel: 'Favorite Bands',
    artists: ['Stone Temple Pilots', 'Paramore'],
    bio: 'Sam Dillon is a Program II major at Duke studying public policy, music, and computer science. She\u2019s been playing bass and singing for five years and works as an audio engineer at Small Town Records, Duke\u2019s student-run record label. She\u2019s excited to bring more live music to campus and create more opportunities for students to perform.',
    photo: '/images/headshots/sam.png',
  },
];
