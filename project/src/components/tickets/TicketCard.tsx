import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, QrCode } from 'lucide-react';
import { Ticket } from '../../types';

interface TicketCardProps {
  ticket: Ticket;
}

const TicketCard: React.FC<TicketCardProps> = ({ ticket }) => {
  return (
    <div className="flip-card w-full h-[250px]">
      <div className="flip-card-inner relative w-full h-full">
        {/* Front side */}
        <div className="flip-card-front absolute w-full h-full">
          <motion.div className="ticket-card h-full">
            <div className="flex items-start justify-between mb-3">
              <div>
                <h3 className="font-sora font-bold text-lg mb-1">{ticket.event.title}</h3>
                <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400 mb-1">
                  <Calendar size={14} />
                  <span className="text-xs">{ticket.event.date}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                  <MapPin size={14} />
                  <span className="text-xs">{ticket.event.location}</span>
                </div>
              </div>
              <div className={`px-2 py-1 text-xs font-medium rounded-full ${
                ticket.chain === 'ethereum' 
                  ? 'bg-indigo/10 text-indigo' 
                  : 'bg-purple-600/10 text-purple-600'
              }`}>
                {ticket.chain === 'ethereum' ? 'ETH' : 'SOL'}
              </div>
            </div>
            
            <div className="border-t border-b border-dashed border-gray-200 dark:border-gray-700 py-3 my-3">
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Token ID</p>
                  <p className="font-mono text-sm">{ticket.tokenId}</p>
                </div>
                <div className="flex flex-col items-end">
                  <p className="text-xs text-gray-500 dark:text-gray-400">Seat</p>
                  <p className="font-mono text-sm">{ticket.seat || 'General Admission'}</p>
                </div>
              </div>
            </div>
            
            <div className="flex justify-between items-center">
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400">Original Price</p>
                <p className="font-sora font-bold">
                  {ticket.event.price} {ticket.chain === 'ethereum' ? 'ETH' : 'SOL'}
                </p>
              </div>
              <div className="flex items-center gap-2">
                {ticket.resellable && (
                  <button className="text-xs border border-emerald text-emerald px-3 py-1 rounded-full">
                    Resell
                  </button>
                )}
                <button className="text-xs bg-primary text-white px-3 py-1 rounded-full">
                  View QR
                </button>
              </div>
            </div>
          </motion.div>
        </div>
        
        {/* Back side */}
        <div className="flip-card-back absolute w-full h-full">
          <motion.div className="ticket-card h-full flex flex-col items-center justify-center">
            <div className="bg-white p-2 rounded-lg mb-4">
              <QrCode size={120} />
            </div>
            <p className="font-sora font-bold mb-1">{ticket.event.title}</p>
            <p className="text-xs text-gray-600 dark:text-gray-400 mb-2">{ticket.tokenId}</p>
            <div className="bg-emerald/10 text-emerald px-3 py-1 rounded-full text-sm flex items-center gap-1">
              <span className="w-2 h-2 bg-emerald rounded-full"></span>
              Verified
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default TicketCard;