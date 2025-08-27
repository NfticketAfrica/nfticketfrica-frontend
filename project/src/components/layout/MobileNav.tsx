import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, Calendar, Ticket, UserCircle, QrCode, Shield } from 'lucide-react';
import { useAccount } from 'wagmi';

const MobileNav: React.FC = () => {
  const location = useLocation();
  const { address, isConnected } = useAccount();
  
  // Check if user is admin - now includes both wallet addresses
  const adminWallets = [
    '0x71C7656EC7ab88b098defB751B7401B5f6d8976F',
    '0xF18D00740016Da0956C83D82131B4FaEE9ae4746'
  ];
  const isAdmin = isConnected && address && adminWallets.includes(address);

  const navLinks = [
    { name: 'Home', path: '/', icon: <Home size={20} /> },
    { name: 'Events', path: '/events', icon: <Calendar size={20} /> },
    { name: 'My Tickets', path: '/my-tickets', icon: <Ticket size={20} /> },
    { name: 'Create', path: '/dashboard', icon: <UserCircle size={20} /> },
    isAdmin 
      ? { name: 'Admin', path: '/admin', icon: <Shield size={20} /> }
      : { name: 'Verify', path: '/verify', icon: <QrCode size={20} /> },
  ];

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white dark:bg-jet border-t border-gray-200 dark:border-gray-800 z-50">
      <div className="flex justify-around items-center px-2 py-3">
        {navLinks.map((link) => (
          <Link
            key={link.name}
            to={link.path}
            className="flex flex-col items-center"
          >
            <div className={`p-2 rounded-full ${
              location.pathname === link.path 
                ? 'text-white bg-primary' 
                : 'text-gray-600 dark:text-gray-400'
            }`}>
              {link.icon}
            </div>
            <span className={`text-xs mt-1 ${
              location.pathname === link.path 
                ? 'text-primary font-medium' 
                : 'text-gray-600 dark:text-gray-400'
            }`}>
              {link.name}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default MobileNav;