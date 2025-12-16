export interface NFT {
  id: string;
  name: string;
  description: string;
  image: string;
  owner: string;
  pricePerDay: number;
  isRented: boolean;
  renter?: string;
  rentExpiresAt?: number; // Timestamp
  tags: string[];
}

export interface User {
  address: string;
  balance: number; // Mock balance in ETH
}

export type PageView = 'HOME' | 'MARKETPLACE' | 'CREATE' | 'DASHBOARD' | 'DETAILS';

export interface WalletState {
  isConnected: boolean;
  address: string | null;
  chainId: string | null;
}

export interface GeminiListingAnalysis {
  title: string;
  description: string;
  suggestedPrice: number;
  tags: string[];
}

// Add global declaration for window.ethereum
declare global {
  interface Window {
    ethereum: any;
  }
}