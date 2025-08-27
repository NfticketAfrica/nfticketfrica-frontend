import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { QrCode, Check, X, Search } from 'lucide-react';
import BackButton from '../components/ui/BackButton';

const VerifyPage: React.FC = () => {
  const [verificationMethod, setVerificationMethod] = useState<'qr' | 'manual'>('qr');
  const [walletAddress, setWalletAddress] = useState('');
  const [tokenId, setTokenId] = useState('');
  const [verificationResult, setVerificationResult] = useState<'valid' | 'invalid' | null>(null);
  const [showCamera, setShowCamera] = useState(false);

  const handleVerify = () => {
    const isValid = Math.random() > 0.3;
    setVerificationResult(isValid ? 'valid' : 'invalid');
  };

  const handleScanQR = () => {
    setShowCamera(true);
    setTimeout(() => {
      setShowCamera(false);
      setVerificationResult(Math.random() > 0.3 ? 'valid' : 'invalid');
    }, 2000);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <BackButton />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-8 text-center"
      >
        <h1 className="font-sora font-bold text-3xl md:text-4xl mb-4">Verify Ticket</h1>
        <p className="text-gray-600 dark:text-gray-400 max-w-xl mx-auto">
          Scan a ticket QR code or manually enter wallet address and token ID to verify ticket authenticity
        </p>
      </motion.div>
      
      <div className="max-w-xl mx-auto">
        <div className="bg-white dark:bg-jet-light rounded-xl shadow-xl p-8 border border-gray-100 dark:border-gray-800">
          <div className="flex border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden mb-8">
            <button
              onClick={() => setVerificationMethod('qr')}
              className={`flex-1 py-3 flex items-center justify-center gap-2 ${
                verificationMethod === 'qr'
                  ? 'bg-primary text-white'
                  : 'bg-gray-50 dark:bg-jet-lighter text-gray-700 dark:text-gray-300'
              }`}
            >
              <QrCode size={18} />
              Scan QR
            </button>
            
            <button
              onClick={() => setVerificationMethod('manual')}
              className={`flex-1 py-3 flex items-center justify-center gap-2 ${
                verificationMethod === 'manual'
                  ? 'bg-primary text-white'
                  : 'bg-gray-50 dark:bg-jet-lighter text-gray-700 dark:text-gray-300'
              }`}
            >
              <Search size={18} />
              Manual Entry
            </button>
          </div>
          
          {verificationMethod === 'qr' ? (
            <div className="text-center">
              {showCamera ? (
                <div className="relative w-full h-64 bg-gray-900 rounded-lg mb-6 flex items-center justify-center">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-48 h-48 border-2 border-white/50 rounded-lg"></div>
                  </div>
                  <div className="text-white">Scanning...</div>
                </div>
              ) : (
                <div className="mb-6">
                  <div className="w-48 h-48 bg-gray-100 dark:bg-jet-lighter rounded-lg flex items-center justify-center mx-auto mb-4">
                    <QrCode size={80} className="text-gray-400" />
                  </div>
                  <p className="text-gray-600 dark:text-gray-400">
                    Scan the QR code on the ticket to verify
                  </p>
                </div>
              )}
              
              <button
                onClick={handleScanQR}
                className="btn btn-primary w-full"
                disabled={showCamera}
              >
                {showCamera ? 'Scanning...' : 'Start Scanning'}
              </button>
            </div>
          ) : (
            <div>
              <div className="mb-4">
                <label className="block text-sm font-medium mb-2">Wallet Address</label>
                <input
                  type="text"
                  value={walletAddress}
                  onChange={(e) => setWalletAddress(e.target.value)}
                  placeholder="Enter wallet address"
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-jet-lighter focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              
              <div className="mb-6">
                <label className="block text-sm font-medium mb-2">Token ID</label>
                <input
                  type="text"
                  value={tokenId}
                  onChange={(e) => setTokenId(e.target.value)}
                  placeholder="Enter token ID"
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-jet-lighter focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              
              <button
                onClick={handleVerify}
                className="btn btn-primary w-full"
                disabled={!walletAddress || !tokenId}
              >
                Verify Ticket
              </button>
            </div>
          )}
          
          {verificationResult && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`mt-8 p-4 rounded-lg ${
                verificationResult === 'valid'
                  ? 'bg-emerald/10 border border-emerald/20'
                  : 'bg-red-500/10 border border-red-500/20'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  verificationResult === 'valid'
                    ? 'bg-emerald text-white'
                    : 'bg-red-500 text-white'
                }`}>
                  {verificationResult === 'valid' ? <Check size={20} /> : <X size={20} />}
                </div>
                
                <div>
                  <h3 className={`font-sora font-bold text-lg ${
                    verificationResult === 'valid' ? 'text-emerald' : 'text-red-500'
                  }`}>
                    {verificationResult === 'valid' ? 'Valid Ticket' : 'Invalid Ticket'}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    {verificationResult === 'valid'
                      ? 'This is an authentic ticket. Entry granted!'
                      : 'This ticket is invalid or has already been used.'
                    }
                  </p>
                </div>
              </div>
              
              {verificationResult === 'valid' && (
                <div className="mt-4 p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Event</p>
                      <p className="font-medium">Afrobeats Festival 2025</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Date</p>
                      <p className="font-medium">May 15, 2025</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Token ID</p>
                      <p className="font-mono text-sm">NFT-24680</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Chain</p>
                      <p className="font-medium">Ethereum</p>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};

export default VerifyPage;