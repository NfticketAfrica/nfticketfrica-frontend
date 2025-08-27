import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Shield, Users, Calendar, BarChart3, Settings, Eye, EyeOff, Trash2, Edit } from 'lucide-react';
import { useWallet } from '../context/WalletContext';
import { useAccount } from 'wagmi';
import BackButton from '../components/ui/BackButton';
import { mockEvents, mockTickets } from '../data/mockData';

const AdminPage: React.FC = () => {
  const { isConnected, setShowConnectModal } = useWallet();
  const { address } = useAccount();
  const [activeTab, setActiveTab] = useState<'overview' | 'events' | 'users' | 'settings'>('overview');
  
  // Check if user is admin - now includes both wallet addresses
  const adminWallets = [
    '0x71C7656EC7ab88b098defB751B7401B5f6d8976F',
    '0xF18D00740016Da0956C83D82131B4FaEE9ae4746'
  ];
  const isAdmin = isConnected && address && adminWallets.includes(address);

  if (!isConnected) {
    return (
      <div className="container mx-auto px-4 py-16">
        <BackButton />
        <div className="text-center max-w-lg mx-auto">
          <Shield size={64} className="mx-auto mb-4 text-primary" />
          <h1 className="font-sora font-bold text-3xl mb-4">Admin Access Required</h1>
          <p className="text-gray-600 dark:text-gray-400 mb-8">
            You need to connect your wallet to access the admin panel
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

  if (!isAdmin) {
    return (
      <div className="container mx-auto px-4 py-16">
        <BackButton />
        <div className="text-center max-w-lg mx-auto">
          <Shield size={64} className="mx-auto mb-4 text-red-500" />
          <h1 className="font-sora font-bold text-3xl mb-4">Access Denied</h1>
          <p className="text-gray-600 dark:text-gray-400 mb-8">
            You don't have admin privileges to access this page
          </p>
        </div>
      </div>
    );
  }

  const stats = [
    { label: 'Total Events', value: mockEvents.length, icon: Calendar, color: 'text-primary' },
    { label: 'Total Tickets Sold', value: mockEvents.reduce((sum, event) => sum + event.soldTickets, 0), icon: BarChart3, color: 'text-emerald' },
    { label: 'Active Users', value: '1,234', icon: Users, color: 'text-indigo' },
    { label: 'Revenue (ETH)', value: '45.67', icon: BarChart3, color: 'text-gold' },
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <BackButton />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-8"
      >
        <div className="flex items-center gap-3 mb-4">
          <Shield className="text-primary" size={32} />
          <h1 className="font-sora font-bold text-3xl md:text-4xl">Admin Dashboard</h1>
        </div>
        <p className="text-gray-600 dark:text-gray-400">
          Manage events, users, and platform settings
        </p>
      </motion.div>
      
      <div className="mb-8 border-b border-gray-200 dark:border-gray-800">
        <div className="flex space-x-8">
          {[
            { id: 'overview', label: 'Overview', icon: BarChart3 },
            { id: 'events', label: 'Events', icon: Calendar },
            { id: 'users', label: 'Users', icon: Users },
            { id: 'settings', label: 'Settings', icon: Settings },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`pb-4 px-2 font-medium flex items-center gap-2 ${
                activeTab === tab.id
                  ? 'border-b-2 border-primary text-primary'
                  : 'text-gray-600 dark:text-gray-400'
              }`}
            >
              <tab.icon size={18} />
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {activeTab === 'overview' && (
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, index) => (
              <div key={index} className="card">
                <div className="flex items-center justify-between mb-4">
                  <stat.icon className={stat.color} size={24} />
                </div>
                <h3 className="font-sora font-bold text-2xl mb-1">{stat.value}</h3>
                <p className="text-gray-600 dark:text-gray-400">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="card">
              <h3 className="font-sora font-bold text-xl mb-4">Recent Events</h3>
              <div className="space-y-3">
                {mockEvents.slice(0, 5).map((event) => (
                  <div key={event.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-jet-lighter rounded-lg">
                    <div>
                      <p className="font-medium">{event.title}</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{event.date}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium">{event.soldTickets}/{event.totalTickets}</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">tickets sold</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="card">
              <h3 className="font-sora font-bold text-xl mb-4">Platform Activity</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span>Events Created Today</span>
                  <span className="font-bold text-primary">3</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Tickets Sold Today</span>
                  <span className="font-bold text-emerald">127</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>New Users Today</span>
                  <span className="font-bold text-indigo">45</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Revenue Today (ETH)</span>
                  <span className="font-bold text-gold">2.34</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {activeTab === 'events' && (
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="card">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-sora font-bold text-xl">Manage Events</h3>
              <button className="btn btn-primary">Add New Event</button>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200 dark:border-gray-700">
                    <th className="text-left py-3 px-4">Event</th>
                    <th className="text-left py-3 px-4">Date</th>
                    <th className="text-left py-3 px-4">Tickets</th>
                    <th className="text-left py-3 px-4">Revenue</th>
                    <th className="text-left py-3 px-4">Status</th>
                    <th className="text-left py-3 px-4">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {mockEvents.map((event) => (
                    <tr key={event.id} className="border-b border-gray-100 dark:border-gray-800">
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-3">
                          <img src={event.image} alt={event.title} className="w-10 h-10 rounded object-cover" />
                          <div>
                            <p className="font-medium">{event.title}</p>
                            <p className="text-sm text-gray-600 dark:text-gray-400">{event.location}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-4">{event.date}</td>
                      <td className="py-3 px-4">{event.soldTickets}/{event.totalTickets}</td>
                      <td className="py-3 px-4">{(event.soldTickets * event.price).toFixed(3)} {event.chain === 'ethereum' ? 'ETH' : 'SOL'}</td>
                      <td className="py-3 px-4">
                        <span className={`px-2 py-1 rounded-full text-xs ${
                          event.soldOut ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'
                        }`}>
                          {event.soldOut ? 'Sold Out' : 'Active'}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex gap-2">
                          <button className="p-1 text-gray-600 hover:text-primary">
                            <Edit size={16} />
                          </button>
                          <button className="p-1 text-gray-600 hover:text-emerald">
                            <Eye size={16} />
                          </button>
                          <button className="p-1 text-gray-600 hover:text-red-500">
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </motion.div>
      )}

      {activeTab === 'users' && (
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="card">
            <h3 className="font-sora font-bold text-xl mb-6">User Management</h3>
            
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200 dark:border-gray-700">
                    <th className="text-left py-3 px-4">Wallet Address</th>
                    <th className="text-left py-3 px-4">Events Created</th>
                    <th className="text-left py-3 px-4">Tickets Owned</th>
                    <th className="text-left py-3 px-4">Join Date</th>
                    <th className="text-left py-3 px-4">Status</th>
                    <th className="text-left py-3 px-4">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { address: '0x71C7656EC7ab88b098defB751B7401B5f6d8976F', events: 2, tickets: 3, joinDate: 'Jan 15, 2025', status: 'Active' },
                    { address: '0xF18D00740016Da0956C83D82131B4FaEE9ae4746', events: 1, tickets: 2, joinDate: 'Jan 18, 2025', status: 'Active' },
                    { address: 'HN7cABqLq46Es1jh92dQQisAq662SmxELLLsHHe4YWrH', events: 0, tickets: 1, joinDate: 'Jan 20, 2025', status: 'Active' },
                    { address: '0x742d35Cc6634C0532925a3b8D4C0532925a3b8D4', events: 1, tickets: 0, joinDate: 'Jan 22, 2025', status: 'Active' },
                  ].map((user, index) => (
                    <tr key={index} className="border-b border-gray-100 dark:border-gray-800">
                      <td className="py-3 px-4 font-mono text-sm">{user.address.substring(0, 10)}...{user.address.substring(user.address.length - 8)}</td>
                      <td className="py-3 px-4">{user.events}</td>
                      <td className="py-3 px-4">{user.tickets}</td>
                      <td className="py-3 px-4">{user.joinDate}</td>
                      <td className="py-3 px-4">
                        <span className="px-2 py-1 rounded-full text-xs bg-green-100 text-green-800">
                          {user.status}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex gap-2">
                          <button className="p-1 text-gray-600 hover:text-primary">
                            <Eye size={16} />
                          </button>
                          <button className="p-1 text-gray-600 hover:text-red-500">
                            <EyeOff size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </motion.div>
      )}

      {activeTab === 'settings' && (
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="card">
              <h3 className="font-sora font-bold text-xl mb-6">Platform Settings</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Platform Fee (%)</label>
                  <input
                    type="number"
                    defaultValue="2.5"
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-jet-lighter focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Max Ticket Price (ETH)</label>
                  <input
                    type="number"
                    defaultValue="10"
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-jet-lighter focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Royalty Rate (%)</label>
                  <input
                    type="number"
                    defaultValue="5"
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-jet-lighter focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <button className="btn btn-primary w-full">Save Settings</button>
              </div>
            </div>

            <div className="card">
              <h3 className="font-sora font-bold text-xl mb-6">Admin Actions</h3>
              <div className="space-y-4">
                <button className="btn btn-outline w-full">Export User Data</button>
                <button className="btn btn-outline w-full">Export Event Data</button>
                <button className="btn btn-outline w-full">Generate Revenue Report</button>
                <button className="btn btn-secondary w-full">Backup Database</button>
                <button className="btn bg-red-500 text-white hover:bg-red-600 w-full">Emergency Stop</button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default AdminPage;