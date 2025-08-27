import React, { createContext, useState, useContext, ReactNode } from 'react';
import { useAccount, useDisconnect } from 'wagmi';

interface WalletContextType {
  isConnected: boolean;
  walletAddress: string | null;
  chain: 'ethereum' | 'solana' | null;
  connectWallet: (chain: 'ethereum' | 'solana') => void;
  disconnectWallet: () => void;
  showConnectModal: boolean;
  setShowConnectModal: (show: boolean) => void;
}

const WalletContext = createContext<WalletContextType | undefined>(undefined);

export const useWallet = () => {
  const context = useContext(WalletContext);
  if (context === undefined) {
    throw new Error('useWallet must be used within a WalletProvider');
  }
  return context;
};

interface WalletProviderProps {
  children: ReactNode;
}

export const WalletProvider = ({ children }: WalletProviderProps) => {
  const { address, isConnected: wagmiConnected } = useAccount();
  const { disconnect } = useDisconnect();
  const [chain, setChain] = useState<'ethereum' | 'solana' | null>(null);
  const [showConnectModal, setShowConnectModal] = useState(false);

  // Use wagmi's connection state for Ethereum
  const isConnected = wagmiConnected || false;
  const walletAddress = address || null;

  const connectWallet = (selectedChain: 'ethereum' | 'solana') => {
    if (selectedChain === 'ethereum') {
      // RainbowKit will handle the connection
      setChain('ethereum');
      setShowConnectModal(false);
    } else {
      // For Solana, we'll implement this later
      const mockSolanaAddress = 'HN7cABqLq46Es1jh92dQQisAq662SmxELLLsHHe4YWrH';
      setChain('solana');
      setShowConnectModal(false);
    }
  };

  const disconnectWallet = () => {
    if (chain === 'ethereum') {
      disconnect();
    }
    setChain(null);
  };

  const value = {
    isConnected,
    walletAddress,
    chain: wagmiConnected ? 'ethereum' : chain,
    connectWallet,
    disconnectWallet,
    showConnectModal,
    setShowConnectModal,
  };

  return <WalletContext.Provider value={value}>{children}</WalletContext.Provider>;
};