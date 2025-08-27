import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, Clock, MapPin, User, Ticket as TicketIcon, ArrowLeft, Share2 } from 'lucide-react';
import { useWallet } from '../context/WalletContext';
import { mockEvents } from '../data/mockData';

const EventDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { isConnected, setShowConnectModal } = useWallet();
  
  // Find the event with the matching ID
  const event = mockEvents.find(e => e.id === id);
  
  if (!event) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="font-sora font-bold text-3xl mb-4">Event Not Found</h1>
        <p className="text-gray-600 dark:text-gray-400 mb-8">
          The event you're looking for doesn't exist or has been removed.
        </p>
        <Link to="/events" className="btn btn-primary">
          Browse Events
        </Link>
      </div>
    );
  }

  const handleBuyTicket = () => {
    if (!isConnected) {
      setShowConnectModal(true);
      return;
    }
    
    // In a real app, this would initiate the purchase process
    alert('Purchase initiated! This would connect to the blockchain in a real app.');
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <Link to="/events" className="inline-flex items-center text-gray-600 dark:text-gray-400 hover:text-primary mb-6">
        <ArrowLeft size={16} className="mr-2" />
        Back to Events
      </Link>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column (Main Content) */}
        <div className="lg:col-span-2">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative rounded-xl overflow-hidden mb-6">
              <img 
                src={event.image} 
                alt={event.title}
                className="w-full aspect-[2/1] object-cover"
              />
              <div className="absolute top-4 left-4">
                <span className={`px-3 py-1 text-sm font-medium rounded-full ${
                  event.chain === 'ethereum' 
                    ? 'bg-indigo/90 text-white' 
                    : 'bg-purple-600/90 text-white'
                }`}>
                  {event.chain === 'ethereum' ? 'Ethereum' : 'Solana'}
                </span>
              </div>
            </div>
            
            <h1 className="font-sora font-bold text-3xl md:text-4xl mb-4">{event.title}</h1>
            
            <div className="flex flex-wrap gap-6 mb-8">
              <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                <Calendar size={18} />
                <span>{event.date}</span>
              </div>
              
              <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                <Clock size={18} />
                <span>{event.time}</span>
              </div>
              
              <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                <MapPin size={18} />
                <span>{event.location}</span>
              </div>
              
              <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                <User size={18} />
                <span>Organized by {event.creator}</span>
              </div>
            </div>
            
            <div className="bg-white dark:bg-jet-light rounded-xl p-6 mb-8 border border-gray-100 dark:border-gray-800">
              <h2 className="font-sora font-bold text-xl mb-4">About This Event</h2>
              <p className="text-gray-700 dark:text-gray-300 whitespace-pre-line">
                {event.description}
              </p>
            </div>
            
            <div className="bg-white dark:bg-jet-light rounded-xl p-6 border border-gray-100 dark:border-gray-800">
              <h2 className="font-sora font-bold text-xl mb-4">Location</h2>
              <div className="bg-gray-100 dark:bg-jet-lighter h-64 rounded-lg mb-4 flex items-center justify-center">
                <MapPin size={32} className="text-gray-400" />
                <span className="ml-2 text-gray-500">Map placeholder</span>
              </div>
              <p className="text-gray-700 dark:text-gray-300">
                {event.location}
              </p>
            </div>
          </motion.div>
        </div>
        
        {/* Right Column (Ticket Info) */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="sticky top-24"
          >
            <div className="bg-white dark:bg-jet-light rounded-xl p-6 border border-gray-100 dark:border-gray-800 shadow-xl">
              <h2 className="font-sora font-bold text-xl mb-6">Tickets</h2>
              
              <div className="flex justify-between items-center mb-2">
                <span className="text-gray-600 dark:text-gray-400">Price</span>
                <span className="font-sora font-bold text-2xl">
                  {event.price} {event.chain === 'ethereum' ? 'ETH' : 'SOL'}
                </span>
              </div>
              
              <div className="flex justify-between items-center mb-6">
                <span className="text-gray-600 dark:text-gray-400">Availability</span>
                <span className={`font-medium ${
                  event.soldOut ? 'text-red-500' : 'text-emerald'
                }`}>
                  {event.soldOut 
                    ? 'Sold Out' 
                    : `${event.totalTickets - event.soldTickets} tickets left`
                  }
                </span>
              </div>
              
              <button
                onClick={handleBuyTicket}
                disabled={event.soldOut}
                className={`w-full btn mb-4 ${
                  event.soldOut 
                    ? 'bg-gray-300 dark:bg-gray-700 cursor-not-allowed' 
                    : 'btn-primary'
                }`}
              >
                <TicketIcon size={18} />
                {event.soldOut ? 'Sold Out' : 'Buy Ticket'}
              </button>
              
              <button className="w-full btn btn-outline">
                <Share2 size={18} />
                Share Event
              </button>
              
              <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
                <h3 className="font-sora font-medium text-lg mb-3">Event Details</h3>
                
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Date</span>
                    <span>{event.date}</span>
                  </div>
                  
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Time</span>
                    <span>{event.time}</span>
                  </div>
                  
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Blockchain</span>
                    <span>{event.chain === 'ethereum' ? 'Ethereum' : 'Solana'}</span>
                  </div>
                  
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Resellable</span>
                    <span>Yes</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default EventDetailPage;