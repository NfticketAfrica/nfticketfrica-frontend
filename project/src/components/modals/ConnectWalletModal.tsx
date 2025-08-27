import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { useWallet } from '../../context/WalletContext';

const ConnectWalletModal: React.FC = () => {
  const { showConnectModal, setShowConnectModal, connectWallet } = useWallet();

  if (!showConnectModal) return null;

  const handleConnectSolana = () => {
    connectWallet('solana');
  };

  return (
    <AnimatePresence>
      {showConnectModal && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setShowConnectModal(false)}
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', damping: 20, stiffness: 300 }}
            className="relative bg-white dark:bg-jet-light rounded-xl p-6 max-w-md w-full mx-auto shadow-2xl border border-gray-200 dark:border-gray-700 z-10 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-sora font-bold">Connect Wallet</h2>
              <button 
                onClick={() => setShowConnectModal(false)}
                className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-jet-lighter transition-colors"
              >
                <X size={24} />
              </button>
            </div>
            
            <div className="space-y-4">
              <div className="p-4 rounded-lg border-2 border-gray-200 dark:border-gray-700">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-full bg-indigo/10 flex items-center justify-center">
                    <img 
                      src="https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/Ethereum-icon-purple.svg/1200px-Ethereum-icon-purple.svg.png" 
                      alt="Ethereum" 
                      className="w-6 h-6"
                    />
                  </div>
                  <div>
                    <p className="font-medium text-lg">Ethereum</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Connect with MetaMask & more</p>
                  </div>
                </div>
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
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                onClick={() => {
                                  openConnectModal();
                                  setShowConnectModal(false);
                                }}
                                className="w-full bg-primary text-white py-3 px-4 rounded-lg font-medium hover:bg-primary/90 transition-colors"
                              >
                                Connect Ethereum Wallet
                              </motion.button>
                            );
                          }

                          return (
                            <div className="text-center">
                              <p className="text-emerald font-medium">✓ Connected to Ethereum</p>
                            </div>
                          );
                        })()}
                      </div>
                    );
                  }}
                </ConnectButton.Custom>
              </div>

              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleConnectSolana}
                className="w-full p-4 flex items-center justify-between rounded-lg border-2 border-gray-200 dark:border-gray-700 hover:border-purple-600 hover:bg-purple-600/5 cursor-pointer transition-all"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-purple-600/10 flex items-center justify-center">
                    <img 
                      src="https://cryptologos.cc/logos/solana-sol-logo.png" 
                      alt="Solana" 
                      className="w-6 h-6"
                    />
                  </div>
                  <div>
                    <p className="font-medium text-lg">Solana</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Connect with Phantom (Coming Soon)</p>
                  </div>
                </div>
                <div className="text-purple-600">
                  →
                </div>
              </motion.div>
            </div>
            
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-6 text-center">
              You'll need a crypto wallet to use NFTicket Africa
            </p>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default ConnectWalletModal;