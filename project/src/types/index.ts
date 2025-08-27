export interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  image: string;
  price: number;
  totalTickets: number;
  soldTickets: number;
  soldOut: boolean;
  chain: 'ethereum' | 'solana';
  creator: string;
}

export interface Ticket {
  id: string;
  tokenId: string;
  event: Event;
  owner: string;
  purchased: string;
  seat?: string;
  resellable: boolean;
  chain: 'ethereum' | 'solana';
}