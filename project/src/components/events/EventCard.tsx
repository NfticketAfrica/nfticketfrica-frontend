import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Ticket as TicketIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Event } from '../../types';

interface EventCardProps {
  event: Event;
}

const EventCard: React.FC<EventCardProps> = ({ event }) => {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="event-card"
    >
      <Link to={`/events/${event.id}`}>
        <div className="relative overflow-hidden rounded-lg mb-4">
          <img 
            src={event.image} 
            alt={event.title}
            className="w-full aspect-[16/9] object-cover"
          />
          <div className="absolute top-3 left-3">
            <span className={`px-3 py-1 text-xs font-medium rounded-full ${
              event.chain === 'ethereum' 
                ? 'bg-indigo/90 text-white' 
                : 'bg-purple-600/90 text-white'
            }`}>
              {event.chain === 'ethereum' ? 'Ethereum' : 'Solana'}
            </span>
          </div>
          {event.soldOut && (
            <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
              <span className="text-white font-sora font-bold text-2xl rotate-12">SOLD OUT</span>
            </div>
          )}
        </div>
        
        <h3 className="font-sora font-bold text-xl mb-2 line-clamp-1">{event.title}</h3>
        
        <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400 mb-2">
          <Calendar size={16} />
          <span className="text-sm">{event.date}</span>
        </div>
        
        <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400 mb-3">
          <MapPin size={16} />
          <span className="text-sm">{event.location}</span>
        </div>
        
        <div className="flex items-center justify-between">
          <span className="font-sora font-bold text-lg">
            {event.price} {event.chain === 'ethereum' ? 'ETH' : 'SOL'}
          </span>
          
          <button
            disabled={event.soldOut}
            className={`btn px-4 py-2 ${
              event.soldOut 
                ? 'bg-gray-300 dark:bg-gray-700 cursor-not-allowed' 
                : 'btn-primary'
            }`}
          >
            <TicketIcon size={16} />
            {event.soldOut ? 'Sold Out' : 'Buy Ticket'}
          </button>
        </div>
      </Link>
    </motion.div>
  );
};

export default EventCard;