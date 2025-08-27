import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Ticket, Sun, Moon, Menu, Shield } from 'lucide-react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { useAccount } from 'wagmi';
import { useWallet } from '../../context/WalletContext';
import { useTheme } from '../../context/ThemeContext';
import ConnectWalletModal from '../modals/ConnectWalletModal';
import Logo from '../ui/Logo';

const Header: React.FC = () => {
  const { address, isConnected } = useAccount();
  const { setShowConnectModal } = useWallet();
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  // Check if user is admin - now includes both wallet addresses
  const adminWallets = [
    '0x71C7656EC7ab88b098defB751B7401B5f6d8976F',
    '0xF18D00740016Da0956C83D82131B4FaEE9ae4746'
  ];
  const isAdmin = isConnected && address && adminWallets.includes(address);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Events', path: '/events' },
    { name: 'My Tickets', path: '/my-tickets' },
    { name: 'Create Event', path: '/dashboard' },
    { name: 'Verify', path: '/verify' },
    ...(isAdmin ? [{ name: 'Admin', path: '/admin' }] : []),
  ];

  const formatAddress = (address: string | undefined) => {
    if (!address) return '';
    return `${address.substring(0, 6)}...${address.substring(address.length - 4)}`;
  };

  return (
    <header className="sticky top-0 z-50 bg-white/80 dark:bg-jet/80 backdrop-blur-md border-b border-gray-100 dark:border-gray-800">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <Logo />
          <span className="text-xl font-sora font-bold">NFTicket Africa</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`text-sm font-medium hover:text-primary transition-colors flex items-center gap-1 ${
                location.pathname === link.path ? 'text-primary' : 'text-gray-700 dark:text-gray-300'
              }`}
            >
              {link.name === 'Admin' && <Shield size={16} />}
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Right side: Theme toggle and Connect button */}
        <div className="flex items-center gap-4">
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={toggleTheme}
            className="p-2 rounded-full bg-gray-100 dark:bg-jet-lighter text-gray-700 dark:text-gray-300"
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </motion.button>

          {isConnected ? (
            <div className="hidden md:flex items-center gap-2">
              <ConnectButton.Custom>
                {({
                  account,
                  chain,
                  openAccountModal,
                  openChainModal,
                  openConnectModal,
                  authenticationStatus,
                  mounted,
                }) => {
                  const ready = mounted && authenticationStatus !== 'loading';
                  const connected =
                    ready &&
                    account &&
                    chain &&
                    (!authenticationStatus ||
                      authenticationStatus === 'authenticated');

                  return (
                    <div
                      {...(!ready && {
                        'aria-hidden': true,
                        'style': {
                          opacity: 0,
                          pointerEvents: 'none',
                          userSelect: 'none',
                        },
                      })}
                    >
                      {(() => {
                        if (!connected) {
                          return (
                            <motion.button
                              whileTap={{ scale: 0.95 }}
                              onClick={openConnectModal}
                              className="btn-connect"
                            >
                              <Ticket size={18} />
                              Connect Wallet
                            </motion.button>
                          );
                        }

                        if (chain?.unsupported) {
                          return (
                            <button onClick={openChainModal} className="btn bg-red-500 text-white">
                              Wrong network
                            </button>
                          );
                        }

                        return (
                          <div className="flex items-center gap-2">
                            <button
                              onClick={openChainModal}
                              className="flex items-center gap-2 px-3 py-1.5 bg-gray-100 dark:bg-jet-lighter rounded-full"
                            >
                              {chain?.hasIcon && (
                                <div
                                  style={{
                                    background: chain.iconBackground,
                                    width: 12,
                                    height: 12,
                                    borderRadius: 999,
                                    overflow: 'hidden',
                                    marginRight: 4,
                                  }}
                                >
                                  {chain.iconUrl && (
                                    <img
                                      alt={chain.name ?? 'Chain icon'}
                                      src={chain.iconUrl}
                                      style={{ width: 12, height: 12 }}
                                    />
                                  )}
                                </div>
                              )}
                              {chain?.name}
                            </button>

                            <button
                              onClick={openAccountModal}
                              className="flex items-center gap-2 px-3 py-1.5 bg-gray-100 dark:bg-jet-lighter rounded-full"
                            >
                              <div className="w-2 h-2 rounded-full bg-green-500" />
                              <span className="text-sm font-medium">{formatAddress(account?.address)}</span>
                              {isAdmin && <Shield size={14} className="text-primary" />}
                            </button>
                          </div>
                        );
                      })()}
                    </div>
                  );
                }}
              </ConnectButton.Custom>
            </div>
          ) : (
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowConnectModal(true)}
              className="hidden md:flex btn-connect"
            >
              <Ticket size={18} />
              Connect Wallet
            </motion.button>
          )}

          {/* Mobile menu button */}
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="p-2 rounded-lg md:hidden bg-gray-100 dark:bg-jet-lighter"
          >
            <Menu size={24} />
          </motion.button>
        </div>
      </div>

      {/* Mobile menu dropdown */}
      {isMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="md:hidden py-4 px-4 bg-white dark:bg-jet-light border-b border-gray-100 dark:border-gray-800"
        >
          <nav className="flex flex-col space-y-4">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsMenuOpen(false)}
                className={`text-sm font-medium hover:text-primary transition-colors flex items-center gap-2 ${
                  location.pathname === link.path ? 'text-primary' : 'text-gray-700 dark:text-gray-300'
                }`}
              >
                {link.name === 'Admin' && <Shield size={16} />}
                {link.name}
              </Link>
            ))}
            {!isConnected && (
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  setShowConnectModal(true);
                  setIsMenuOpen(false);
                }}
                className="btn-connect w-full"
              >
                <Ticket size={18} />
                Connect Wallet
              </motion.button>
            )}
          </nav>
        </motion.div>
      )}

      <ConnectWalletModal />
    </header>
  );
};

export default Header;