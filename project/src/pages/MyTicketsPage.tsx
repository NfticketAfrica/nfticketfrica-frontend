import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useWallet } from '../context/WalletContext';
import TicketCard from '../components/tickets/TicketCard';
import BackButton from '../components/ui/BackButton';
import { mockTickets } from '../data/mockData';

const MyTicketsPage: React.FC = () => {
  const { isConnected, setShowConnectModal } = useWallet();
  const [activeTab, setActiveTab] = useState<'all' | 'ethereum' | 'solana'>('all');

  const filteredTickets = mockTickets.filter(ticket => {
    if (activeTab === 'all') return true;
    return ticket.chain === activeTab;
  });

  if (!isConnected) {
    return (
      <div className="container mx-auto px-4 py-16">
        <BackButton />
        <div className="text-center max-w-lg mx-auto">
          <h1 className="font-sora font-bold text-3xl mb-4">Connect Your Wallet</h1>
          <p className="text-gray-600 dark:text-gray-400 mb-8">
            You need to connect your wallet to view your tickets
          </p>
          <button
            onClick={() => setShowConnectModal(true)}
            className="btn btn-primary"
          >
            Connect Wallet
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <BackButton />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-8"
      >
        <h1 className="font-sora font-bold text-3xl md:text-4xl mb-4">My Tickets</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Manage your NFT tickets and gain access to your events
        </p>
      </motion.div>
      
      <div className="mb-8 border-b border-gray-200 dark:border-gray-800">
        <div className="flex space-x-8">
          <button
            onClick={() => setActiveTab('all')}
            className={`pb-4 px-2 font-medium ${
              activeTab === 'all'
                ? 'border-b-2 border-primary text-primary'
                : 'text-gray-600 dark:text-gray-400'
            }`}
          >
            All Tickets
          </button>
          
          <button
            onClick={() => setActiveTab('ethereum')}
            className={`pb-4 px-2 font-medium ${
              activeTab === 'ethereum'
                ? 'border-b-2 border-primary text-primary'
                : 'text-gray-600 dark:text-gray-400'
            }`}
          >
            Ethereum
          </button>
          
          <button
            onClick={() => setActiveTab('solana')}
            className={`pb-4 px-2 font-medium ${
              activeTab === 'solana'
                ? 'border-b-2 border-primary text-primary'
                : 'text-gray-600 dark:text-gray-400'
            }`}
          >
            Solana
          </button>
        </div>
      </div>
      
      {filteredTickets.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredTickets.map((ticket, index) => (
            <motion.div
              key={ticket.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
            >
              <TicketCard ticket={ticket} />
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-gray-500 dark:text-gray-400 text-lg">
            You don't have any {activeTab !== 'all' ? activeTab : ''} tickets yet.
          </p>
          <button
            onClick={() => window.location.href = '/events'}
            className="mt-4 btn btn-primary"
          >
            Browse Events
          </button>
        </div>
      )}
    </div>
  );
};

export default MyTicketsPage;