// Dữ liệu mẫu lấy theo nội dung Figma (See All Events, Organizer Profile, Invite Friend, Share)
// Ảnh export từ Figma qua MCP (assets/images/figma)
const img = {
  joMalone: require('../../assets/images/figma/event-jo-malone.png'),
  jazz: require('../../assets/images/figma/event-jazz.png'),
  women: require('../../assets/images/figma/event-women.png'),
  kids: require('../../assets/images/figma/event-kids.png'),
  jimi: require('../../assets/images/figma/event-jimi.png'),
  gala: require('../../assets/images/figma/event-gala.png'),
};

const avatars = {
  'Alex Lee': require('../../assets/images/figma/avatar-alex-lee.png'),
  'Micheal Ulasi': require('../../assets/images/figma/avatar-micheal-ulasi.png'),
  'Ashfak Sayem': require('../../assets/images/figma/avatar-ashfak-sayem.png'),
  'Roman Kutepov': require('../../assets/images/figma/avatar-roman-kutepov.png'),
};

const ADDRESS = '36 Guild Street London, UK';
const DESCRIPTION =
  'Enjoy your favorite dishe and a lovely your friends and family and have a great time. Food from local food trucks will be available for purchase.';

function makeEvent(id, fullTitle, listDate, location, image, imageColor, extra = {}) {
  return {
    id,
    title: fullTitle,
    fullTitle,
    listDate,
    location,
    venue: 'Gala Convention Center',
    dateTime: '14 December, 2021',
    timeRange: 'Tuesday, 4:00PM - 9:00PM',
    organizer: 'Ashfak Sayem',
    organizerRole: 'Organizer',
    price: 120,
    going: 20,
    date: '10',
    month: 'JUNE',
    description: DESCRIPTION,
    image,
    imageColor,
    ...extra,
  };
}

export const allEvents = [
  makeEvent('se1', 'Jo Malone London’s Mother’s Day Presents', 'Wed, Apr 28 • 5:30 PM', 'Radius Gallery • Santa Cruz, CA', img.joMalone, '#FFCD6C'),
  makeEvent('se2', 'A Virtual Evening of Smooth Jazz', 'Sat, May 1 • 2:00 PM', 'Lot 13 • Oakland, CA', img.jazz, '#FFB5A7'),
  makeEvent('se3', "Women's Leadership Conference 2021", 'Sat, Apr 24 • 1:30 PM', '53 Bush St • San Francisco, CA', img.women, '#A8DADC'),
  makeEvent('se4', 'International Kids Safe Parents Night Out', 'Fri, Apr 23 • 6:00 PM', 'Lot 13 • Oakland, CA', img.kids, '#BDE0FE'),
  makeEvent('se5', 'Collectivity Plays the Music of Jimi', 'Mon, Jun 21 • 10:00 PM', 'Longboard Margarita Bar', img.jimi, '#CDB4DB'),
  makeEvent('se6', 'International Gala Music Festival', 'Sun, Apr 25 • 10:15 AM', ADDRESS, img.gala, '#FFCD6C'),
];

export const organizerProfile = {
  name: 'David Silbia',
  avatar: require('../../assets/images/figma/organizer-avatar.png'),
  following: 350,
  followers: 346,
  about:
    'Enjoy your favorite dishe and a lovely your friends and family and have a great time. Food from local food trucks will be available for purchase.',
  events: [
    makeEvent('oe1', 'A virtual evening of smooth jazz', '1st May- Sat -2:00 PM', ADDRESS, img.jazz, '#FFCD6C'),
    makeEvent('oe2', 'Jo malone london’s mother’s day', '1st May- Sat -2:00 PM', ADDRESS, img.joMalone, '#FFB5A7'),
    makeEvent('oe3', "Women's leadership conference", '1st May- Sat -2:00 PM', ADDRESS, img.women, '#A8DADC'),
    makeEvent('oe4', 'International kids safe parents night out', '1st May- Sat -2:00 PM', ADDRESS, img.kids, '#BDE0FE'),
    makeEvent('oe5', 'International gala music festival', '1st May- Sat -2:00 PM', ADDRESS, img.gala, '#CDB4DB'),
  ],
  reviews: [
    { id: 'r1', name: 'Rocks Velkeinjen', date: '10 Feb', rating: 4, color: '#F59762' },
    { id: 'r2', name: 'Angelina Zolly', date: '10 Feb', rating: 4, color: '#29D697' },
    { id: 'r3', name: 'Zenifero Bolex', date: '10 Feb', rating: 4, color: '#46CDFB' },
  ].map((review) => ({
    ...review,
    text: 'Cinemas is the ultimate experience to see new movies in Gold Class or Vmax. Find a cinema near you.',
  })),
};

const AVATAR_COLORS = ['#F59762', '#29D697', '#46CDFB', '#EE544A', '#7D67EE', '#FFC53D'];

export const friends = [
  ['Alex Lee', '2k'],
  ['Micheal Ulasi', '56'],
  ['Cristofer', '300'],
  ['David Silbia', '5k'],
  ['Ashfak Sayem', '402'],
  ['Rocks Velkeinjen', '893'],
  ['Roman Kutepov', '225'],
  ['Cristofer Nolan', '322'],
  ['Jhon Wick', '2k'],
  ['Zenifero Bolex', '3k'],
].map(([name, followers], index) => ({
  id: `f${index + 1}`,
  name,
  followers: `${followers} Follwers`,
  avatar: avatars[name] || null,
  color: AVATAR_COLORS[index % AVATAR_COLORS.length],
}));

// Màu gradient icon mạng xã hội theo Figma (Share with friends)
export const shareTargets = [
  { id: 'copy', label: 'Copy Link', colors: ['#EFE9E9', '#EFE9E9'], glyph: 'link' },
  { id: 'whatsapp', label: 'WhatsApp', colors: ['#5BD066', '#27B43E'], glyph: 'W' },
  { id: 'facebook', label: 'Facebook', colors: ['#18ACFE', '#0163E0'], glyph: 'f' },
  { id: 'messenger', label: 'Messenger', colors: ['#FD607A', '#913BFF', '#1A7BFF'], glyph: 'm' },
  { id: 'twitter', label: 'Twitter', colors: ['#3A6EFF', '#06ADFF'], glyph: 't' },
  { id: 'instagram', label: 'Instagram', colors: ['#FB8A2E', '#E2425C', '#8A3AC8'], glyph: 'ig' },
  { id: 'skype', label: 'Skype', colors: ['#58D3EE', '#0B66D1'], glyph: 'S' },
  { id: 'message', label: 'Massage', colors: ['#5AF575', '#13BD2C'], glyph: 'message' },
];

export function getInitials(name) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');
}
