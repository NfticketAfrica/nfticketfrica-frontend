import { Event, Ticket } from '../types';

export const mockEvents: Event[] = [
  {
    id: '1',
    title: 'Afrobeats Festival 2025',
    description: `Join us for the biggest Afrobeats festival of the year, featuring top artists from across Africa. This two-day extravaganza will showcase the best of African music, food, and culture.

The lineup includes award-winning performers from Nigeria, Ghana, South Africa, and Kenya, delivering non-stop entertainment on multiple stages.

Don't miss out on this celebration of African musical heritage with state-of-the-art sound systems and stunning visual productions that will transport you into the heart of African rhythms.`,
    date: 'May 15, 2025',
    time: '18:00',
    location: 'Lagos, Nigeria',
    image: 'https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    price: 0.08,
    totalTickets: 5000,
    soldTickets: 3750,
    soldOut: false,
    chain: 'ethereum',
    creator: 'African Beats Ltd',
  },
  {
    id: '2',
    title: 'Tech Innovate Summit Nairobi',
    description: `The most anticipated tech conference in East Africa returns for its 5th edition. Tech Innovate Summit brings together entrepreneurs, developers, investors, and tech enthusiasts from across the continent.

Featuring keynote speeches, panel discussions, workshops, and networking opportunities focused on blockchain, AI, and emerging technologies in the African context.

Special sessions on blockchain applications for African businesses and the future of decentralized finance in emerging markets.`,
    date: 'June 8-10, 2025',
    time: '09:00',
    location: 'Nairobi, Kenya',
    image: 'https://images.pexels.com/photos/2833037/pexels-photo-2833037.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    price: 0.15,
    totalTickets: 1200,
    soldTickets: 850,
    soldOut: false,
    chain: 'solana',
    creator: 'TechHub Africa',
  },
  {
    id: '3',
    title: 'African Fashion Week',
    description: `Experience the vibrant colors and bold designs of contemporary African fashion at this premier fashion event. African Fashion Week showcases the work of both established and emerging designers from across the continent.

The runway will feature innovative collections that blend traditional African textiles and patterns with modern silhouettes and techniques.

Attendees will enjoy exclusive access to designer showcases, pop-up shops, and networking events with industry professionals.`,
    date: 'July 22-25, 2025',
    time: '14:00',
    location: 'Accra, Ghana',
    image: 'https://images.pexels.com/photos/2249428/pexels-photo-2249428.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    price: 0.05,
    totalTickets: 800,
    soldTickets: 800,
    soldOut: true,
    chain: 'ethereum',
    creator: 'Continental Styles',
  },
  {
    id: '4',
    title: 'Pan-African Film Festival',
    description: `Celebrating the rich storytelling traditions of Africa through cinema. This week-long festival features screenings of feature films, documentaries, and short films from across the continent and diaspora.

Special events include director Q&As, workshops on film production, and discussions on the future of African cinema in the global marketplace.

The festival will highlight emerging talent and showcase works that address contemporary social and political issues across Africa.`,
    date: 'August 3-9, 2025',
    time: '12:00',
    location: 'Cairo, Egypt',
    image: 'https://images.pexels.com/photos/7991579/pexels-photo-7991579.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    price: 0.03,
    totalTickets: 1500,
    soldTickets: 900,
    soldOut: false,
    chain: 'solana',
    creator: 'AfriCinema Collective',
  },
  {
    id: '5',
    title: 'African Innovation Expo',
    description: `Discover groundbreaking solutions developed by African entrepreneurs and researchers at this premier innovation showcase. The expo features projects in renewable energy, healthcare, agriculture, and digital technologies.

Interactive exhibits allow visitors to experience cutting-edge inventions firsthand, while technical demonstrations provide insight into the development process.

Special attention will be given to innovations addressing the unique challenges and opportunities of the African continent.`,
    date: 'September 15-17, 2025',
    time: '10:00',
    location: 'Cape Town, South Africa',
    image: 'https://images.pexels.com/photos/7096/people-woman-coffee-meeting.jpg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    price: 0.1,
    totalTickets: 2000,
    soldTickets: 1200,
    soldOut: false,
    chain: 'ethereum',
    creator: 'Africa Innovates',
  },
  {
    id: '6',
    title: 'African Culinary Festival',
    description: `Embark on a gastronomic journey across Africa at this celebration of the continent's diverse culinary traditions. Featuring renowned chefs, food demonstrations, tastings, and cultural performances.

Visitors can sample dishes from North, West, East, and Southern African cuisines, learn traditional cooking techniques, and discover the stories behind iconic African foods.

The festival also includes a marketplace where attendees can purchase authentic ingredients, cookbooks, and artisanal food products.`,
    date: 'October 5-7, 2025',
    time: '11:00',
    location: 'Marrakech, Morocco',
    image: 'https://images.pexels.com/photos/5638732/pexels-photo-5638732.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    price: 0.07,
    totalTickets: 1000,
    soldTickets: 1000,
    soldOut: true,
    chain: 'solana',
    creator: 'Taste of Africa',
  },
];

export const mockTickets: Ticket[] = [
  {
    id: '1',
    tokenId: 'ETH-1234567',
    event: mockEvents[0], // Afrobeats Festival
    owner: '0x71C7656EC7ab88b098defB751B7401B5f6d8976F',
    purchased: 'April 20, 2025',
    resellable: true,
    chain: 'ethereum',
  },
  {
    id: '2',
    tokenId: 'SOL-7654321',
    event: mockEvents[1], // Tech Innovate Summit
    owner: 'HN7cABqLq46Es1jh92dQQisAq662SmxELLLsHHe4YWrH',
    purchased: 'May 15, 2025',
    seat: 'VIP A-12',
    resellable: true,
    chain: 'solana',
  },
  {
    id: '3',
    tokenId: 'ETH-9876543',
    event: mockEvents[4], // African Innovation Expo
    owner: '0x71C7656EC7ab88b098defB751B7401B5f6d8976F',
    purchased: 'July 8, 2025',
    resellable: false,
    chain: 'ethereum',
  },
];