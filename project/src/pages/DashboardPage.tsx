import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, MapPin, Ticket, Image, Plus, Feather as Ethereum, Coins } from 'lucide-react';
import { useWallet } from '../context/WalletContext';
import BackButton from '../components/ui/BackButton';
import { mockEvents } from '../data/mockData';

const DashboardPage: React.FC = () => {
  const { isConnected, setShowConnectModal } = useWallet();
  const [selectedTab, setSelectedTab] = useState<'create' | 'manage'>('create');
  const createdEvents = mockEvents.slice(0, 2);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    date: '',
    time: '',
    location: '',
    image: '',
    price: '',
    quantity: '',
    chain: 'ethereum',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Event created successfully!');
    setFormData({
      title: '',
      description: '',
      date: '',
      time: '',
      location: '',
      image: '',
      price: '',
      quantity: '',
      chain: 'ethereum',
    });
  };

  if (!isConnected) {
    return (
      <div className="container mx-auto px-4 py-16">
        <BackButton />
        <div className="text-center max-w-lg mx-auto">
          <h1 className="font-sora font-bold text-3xl mb-4">Connect Your Wallet</h1>
          <p className="text-gray-600 dark:text-gray-400 mb-8">
            You need to connect your wallet to create and manage events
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
        <h1 className="font-sora font-bold text-3xl md:text-4xl mb-4">Event Creator Dashboard</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Create and manage your events with blockchain ticketing
        </p>
      </motion.div>
      
      <div className="mb-8 border-b border-gray-200 dark:border-gray-800">
        <div className="flex space-x-8">
          <button
            onClick={() => setSelectedTab('create')}
            className={`pb-4 px-2 font-medium ${
              selectedTab === 'create'
                ? 'border-b-2 border-primary text-primary'
                : 'text-gray-600 dark:text-gray-400'
            }`}
          >
            Create Event
          </button>
          
          <button
            onClick={() => setSelectedTab('manage')}
            className={`pb-4 px-2 font-medium ${
              selectedTab === 'manage'
                ? 'border-b-2 border-primary text-primary'
                : 'text-gray-600 dark:text-gray-400'
            }`}
          >
            Manage Events
          </button>
        </div>
      </div>
      
      {selectedTab === 'create' ? (
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="bg-white dark:bg-jet-light rounded-xl p-8 border border-gray-100 dark:border-gray-800">
            <h2 className="font-sora font-bold text-2xl mb-6">Create New Event</h2>
            
            <form onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium mb-2">Event Title</label>
                  <div className="relative">
                    <Ticket className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                    <input
                      type="text"
                      name="title"
                      value={formData.title}
                      onChange={handleChange}
                      placeholder="Enter event name"
                      className="w-full pl-12 pr-4 py-3 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-jet-lighter focus:outline-none focus:ring-2 focus:ring-primary"
                      required
                    />
                  </div>
                </div>
                
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium mb-2">Description</label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="Describe your event"
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-jet-lighter focus:outline-none focus:ring-2 focus:ring-primary"
                    rows={4}
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Date</label>
                  <div className="relative">
                    <Calendar className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                    <input
                      type="date"
                      name="date"
                      value={formData.date}
                      onChange={handleChange}
                      className="w-full pl-12 pr-4 py-3 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-jet-lighter focus:outline-none focus:ring-2 focus:ring-primary"
                      required
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Time</label>
                  <div className="relative">
                    <Clock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                    <input
                      type="time"
                      name="time"
                      value={formData.time}
                      onChange={handleChange}
                      className="w-full pl-12 pr-4 py-3 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-jet-lighter focus:outline-none focus:ring-2 focus:ring-primary"
                      required
                    />
                  </div>
                </div>
                
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium mb-2">Location</label>
                  <div className="relative">
                    <MapPin className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                    <input
                      type="text"
                      name="location"
                      value={formData.location}
                      onChange={handleChange}
                      placeholder="Enter venue location"
                      className="w-full pl-12 pr-4 py-3 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-jet-lighter focus:outline-none focus:ring-2 focus:ring-primary"
                      required
                    />
                  </div>
                </div>
                
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium mb-2">Banner Image URL</label>
                  <div className="relative">
                    <Image className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                    <input
                      type="text"
                      name="image"
                      value={formData.image}
                      onChange={handleChange}
                      placeholder="Enter image URL"
                      className="w-full pl-12 pr-4 py-3 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-jet-lighter focus:outline-none focus:ring-2 focus:ring-primary"
                      required
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Blockchain</label>
                  <select
                    name="chain"
                    value={formData.chain}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-jet-lighter focus:outline-none focus:ring-2 focus:ring-primary"
                    required
                  >
                    <option value="ethereum">Ethereum</option>
                    <option value="solana">Solana</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Ticket Price</label>
                  <div className="relative">
                    <Coins className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                    <input
                      type="number"
                      name="price"
                      value={formData.price}
                      onChange={handleChange}
                      placeholder="0.01"
                      step="0.001"
                      min="0"
                      className="w-full pl-12 pr-4 py-3 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-jet-lighter focus:outline-none focus:ring-2 focus:ring-primary"
                      required
                    />
                    <div className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-500">
                      {formData.chain === 'ethereum' ? 'ETH' : 'SOL'}
                    </div>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Number of Tickets</label>
                  <input
                    type="number"
                    name="quantity"
                    value={formData.quantity}
                    onChange={handleChange}
                    placeholder="100"
                    min="1"
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-jet-lighter focus:outline-none focus:ring-2 focus:ring-primary"
                    required
                  />
                </div>
                
                <div className="md:col-span-2 mt-4">
                  <button
                    type="submit"
                    className="w-full btn btn-primary"
                  >
                    <Plus size={18} />
                    Create Event
                  </button>
                </div>
              </div>
            </form>
          </div>
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="bg-white dark:bg-jet-light rounded-xl p-8 border border-gray-100 dark:border-gray-800">
            <h2 className="font-sora font-bold text-2xl mb-6">Your Events</h2>
            
            {createdEvents.length > 0 ? (
              <div className="space-y-6">
                {createdEvents.map((event) => (
                  <div
                    key={event.id}
                    className="dashboard-card flex flex-col md:flex-row gap-6"
                  >
                    <div className="md:w-1/4">
                      <img
                        src={event.image}
                        alt={event.title}
                        className="w-full h-40 object-cover rounded-lg"
                      />
                    </div>
                    
                    <div className="md:w-3/4">
                      <div className="flex flex-wrap justify-between items-start gap-4 mb-4">
                        <div>
                          <h3 className="font-sora font-bold text-xl mb-2">{event.title}</h3>
                          <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400 mb-1">
                            <Calendar size={16} />
                            <span className="text-sm">{event.date}</span>
                          </div>
                          <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                            <MapPin size={16} />
                            <span className="text-sm">{event.location}</span>
                          </div>
                        </div>
                        
                        <div className={`px-3 py-1 rounded-full text-sm ${
                          event.chain === 'ethereum'
                            ? 'bg-primary/10 text-primary'
                            : 'bg-primary/10 text-primary'
                        }`}>
                          {event.chain === 'ethereum' ? 'Ethereum' : 'Solana'}
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-3 gap-4 mb-4">
                        <div className="bg-gray-50 dark:bg-jet-lighter p-3 rounded-lg text-center">
                          <p className="text-sm text-gray-500 dark:text-gray-400">Price</p>
                          <p className="font-sora font-bold">
                            {event.price} {event.chain === 'ethereum' ? 'ETH' : 'SOL'}
                          </p>
                        </div>
                        
                        <div className="bg-gray-50 dark:bg-jet-lighter p-3 rounded-lg text-center">
                          <p className="text-sm text-gray-500 dark:text-gray-400">Total</p>
                          <p className="font-sora font-bold">{event.totalTickets}</p>
                        
                        </div>
                        
                        <div className="bg-gray-50 dark:bg-jet-lighter p-3 rounded-lg text-center">
                          <p className="text-sm text-gray-500 dark:text-gray-400">Sold</p>
                          <p className="font-sora font-bold">{event.soldTickets}</p>
                        </div>
                      </div>
                      
                      <div className="flex flex-wrap gap-3">
                        <button className="btn btn-primary">
                          Manage Event
                        </button>
                        <button className="btn btn-outline">
                          View Sales
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-gray-500 dark:text-gray-400 text-lg mb-4">
                  You haven't created any events yet.
                </p>
                <button
                  onClick={() => setSelectedTab('create')}
                  className="btn btn-primary"
                >
                  Create Your First Event
                </button>
              </div>
            )}
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default DashboardPage;