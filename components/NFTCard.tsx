import React from 'react';
import { NFT } from '../types';
import { Clock, Tag, User as UserIcon } from 'lucide-react';

interface NFTCardProps {
  nft: NFT;
  onRent: (nft: NFT) => void;
  onViewDetails: (nft: NFT) => void;
  isOwner: boolean;
  disabled?: boolean;
}

const NFTCard: React.FC<NFTCardProps> = ({ nft, onRent, onViewDetails, isOwner, disabled }) => {
  const getTimeRemaining = (expiry?: number) => {
    if (!expiry) return '';
    const diff = expiry - Date.now();
    if (diff <= 0) return 'Expired';
    
    const hours = Math.floor(diff / (1000 * 60 * 60));
    if (hours < 1) return '< 1h left';
    if (hours < 24) return `${hours}h left`;
    
    const days = Math.floor(hours / 24);
    return `${days}d left`;
  };

  const timeRemaining = getTimeRemaining(nft.rentExpiresAt);

  return (
    <div className="group relative rounded-2xl overflow-hidden flex flex-col h-full bg-gradient-to-b from-surface to-dark border border-slate-700 shadow-lg hover:shadow-primary/30 transition-all">
      <div 
        onClick={() => onViewDetails(nft)}
        className="relative aspect-square overflow-hidden cursor-pointer"
      >
        <img 
          src={nft.image} 
          alt={nft.name} 
          className="w-full h-full object-cover scale-100 group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-100"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="opacity-0 group-hover:opacity-100 text-white font-semibold bg-black/50 px-4 py-2 rounded-full backdrop-blur-sm transform translate-y-3 group-hover:translate-y-0 transition-all">
            View Details
          </span>
        </div>
        {nft.isRented && (
          <div className="absolute top-2 right-2 bg-red-500/90 text-white text-xs font-bold px-2 py-1 rounded-full backdrop-blur-sm shadow-lg">
            RENTED
          </div>
        )}
        {!nft.isRented && (
          <div className="absolute top-2 right-2 bg-primary text-white text-xs font-bold px-2 py-1 rounded-full shadow">
            AVAILABLE
          </div>
        )}
      </div>

      <div className="p-5 flex-1 flex flex-col">
        <div className="flex justify-between items-start mb-2">
          <h3 
            className="text-lg font-bold text-white truncate pr-2 cursor-pointer hover:text-primary transition-colors" 
            title={nft.name}
            onClick={() => onViewDetails(nft)}
          >
            {nft.name}
          </h3>
          <div className="flex items-center space-x-1 text-primary bg-primary/10 px-2 py-1 rounded">
            <span className="font-mono font-bold text-sm">Ξ {nft.pricePerDay}</span>
            <span className="text-[10px] uppercase">/day</span>
          </div>
        </div>

        <p className="text-slate-400 text-sm mb-4 line-clamp-2 flex-grow">{nft.description}</p>

        <div className="flex flex-wrap gap-2 mb-4">
          {nft.tags.map(tag => (
            <span key={tag} className="text-[10px] uppercase tracking-wider bg-slate-700 text-slate-300 px-2 py-1 rounded flex items-center">
              <Tag size={10} className="mr-1" /> {tag}
            </span>
          ))}
        </div>

        <div className="mt-auto border-t border-slate-700 pt-4 flex items-center justify-between">
            <div className="flex items-center text-xs text-slate-500">
                <UserIcon size={12} className="mr-1" />
                <span className="truncate max-w-[80px]">{isOwner ? 'You' : nft.owner}</span>
            </div>
            
            {nft.isRented ? (
                <div className="flex items-center text-xs text-orange-400 font-medium">
                    <Clock size={12} className="mr-1" />
                    <span>{timeRemaining || 'Rented'}</span>
                </div>
            ) : (
                <button 
                    onClick={() => onRent(nft)}
                    disabled={disabled || isOwner || nft.isRented}
                    className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors 
                        ${disabled || isOwner || nft.isRented
                            ? 'bg-slate-700 text-slate-500 cursor-not-allowed' 
                            : 'bg-gradient-to-r from-primary to-secondary text-white shadow-lg hover:opacity-90'}`}
                >
                    {isOwner ? 'Manage' : 'Rent Now'}
                </button>
            )}
        </div>
      </div>
    </div>
  );
};

export default NFTCard;