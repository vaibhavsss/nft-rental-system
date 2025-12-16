import React, { useState, useEffect, useCallback } from 'react';
import { Wallet, LayoutGrid, PlusCircle, User as UserIcon, LogOut, Menu, X, Coins, AlertTriangle, ArrowLeft, History, Calendar, CheckCircle, Search } from 'lucide-react';
import { MOCK_NFTS } from './services/mockData';
import { NFT, PageView, WalletState } from './types';
import NFTCard from './components/NFTCard';
import { analyzeImageForListing } from './services/geminiService';

const EXPECTED_CHAIN_ID = '0xaa36a7'; // Sepolia Testnet
const EXPECTED_NETWORK_NAME = 'Sepolia';

// --- Components defined within App to share state easily without complex context for this mini-project ---

// --- 1. Navbar ---
const Navbar: React.FC<{
  wallet: WalletState;
  onConnect: () => void;
  onDisconnect: () => void;
  onNavigate: (page: PageView) => void;
  currentPage: PageView;
}> = ({ wallet, onConnect, onDisconnect, onNavigate, currentPage }) => {
  const [isOpen, setIsOpen] = useState(false);

  const NavItem = ({ page, icon: Icon, label }: { page: PageView; icon: any; label: string }) => (
    <button
      onClick={() => { onNavigate(page); setIsOpen(false); }}
      className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all ${
        currentPage === page ? 'bg-primary/20 text-primary' : 'text-slate-400 hover:text-white hover:bg-slate-800'
      }`}
    >
      <Icon size={18} />
      <span>{label}</span>
    </button>
  );

  const isWrongNetwork = wallet.isConnected && wallet.chainId && wallet.chainId !== EXPECTED_CHAIN_ID;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-dark/80 backdrop-blur-md border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center cursor-pointer" onClick={() => onNavigate('HOME')}>
            <div className="bg-gradient-to-r from-primary to-secondary p-2 rounded-lg mr-3">
              <Coins size={24} className="text-white" />
            </div>
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
              Grid
            </span>
          </div>

          <div className="hidden md:flex items-center flex-1 mx-6">
            <div className="w-full relative">
              <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
              <input
                type="text"
                placeholder="Search items, collections, accounts"
                className="w-full pl-10 pr-4 py-2 rounded-lg bg-slate-900 border border-slate-700 text-slate-200 focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
              />
            </div>
          </div>

          <div className="hidden md:flex items-center space-x-4">
            <NavItem page="HOME" icon={LayoutGrid} label="Explore" />
            <NavItem page="MARKETPLACE" icon={LayoutGrid} label="Marketplace" />
            <NavItem page="CREATE" icon={PlusCircle} label="List Asset" />
            <NavItem page="DASHBOARD" icon={UserIcon} label="Dashboard" />
          </div>

          <div className="hidden md:flex items-center space-x-4">
            {wallet.isConnected ? (
              <div className="flex items-center space-x-3">
                {/* Network Indicator */}
                {isWrongNetwork ? (
                    <div className="flex items-center px-3 py-1 rounded-lg bg-amber-500/10 border border-amber-500/30 text-xs font-bold text-amber-500 animate-pulse" title={`Expected ${EXPECTED_NETWORK_NAME}`}>
                        <AlertTriangle size={14} className="mr-1.5" />
                        <span>Wrong Net ({parseInt(wallet.chainId || '0', 16)})</span>
                    </div>
                ) : (
                    <div className="flex items-center px-3 py-1 rounded-lg bg-green-500/10 border border-green-500/30 text-xs font-bold text-green-400">
                        <span className="w-2 h-2 rounded-full bg-green-500 mr-2 shadow-[0_0_8px_rgba(34,197,94,0.6)]"></span>
                        {EXPECTED_NETWORK_NAME}
                    </div>
                )}

                <div className="px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-xs font-mono text-slate-300">
                  {wallet.address?.slice(0, 6)}...{wallet.address?.slice(-4)}
                </div>
                <button
                  onClick={onDisconnect}
                  className="p-2 text-slate-400 hover:text-red-400 transition-colors"
                  title="Disconnect"
                >
                  <LogOut size={20} />
                </button>
              </div>
            ) : (
              <button
                onClick={onConnect}
                className="flex items-center space-x-2 bg-white text-dark hover:bg-slate-200 px-4 py-2 rounded-lg font-semibold transition-colors"
              >
                <Wallet size={18} />
                <span>Connect Wallet</span>
              </button>
            )}
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-slate-400 hover:text-white p-2">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-slate-900 border-b border-slate-800 px-4 pt-2 pb-4 space-y-2">
          <NavItem page="HOME" icon={LayoutGrid} label="Explore" />
          <NavItem page="MARKETPLACE" icon={LayoutGrid} label="Marketplace" />
          <NavItem page="CREATE" icon={PlusCircle} label="List Asset" />
          <NavItem page="DASHBOARD" icon={UserIcon} label="Dashboard" />
          <div className="pt-4 border-t border-slate-800">
            {wallet.isConnected ? (
                <div className="space-y-3">
                    <div className="flex items-center justify-between px-2">
                        <span className="text-sm text-slate-400">Network:</span>
                        {isWrongNetwork ? (
                            <span className="text-xs font-bold text-amber-500 flex items-center">
                                <AlertTriangle size={12} className="mr-1" /> Wrong Network
                            </span>
                        ) : (
                            <span className="text-xs font-bold text-green-400">{EXPECTED_NETWORK_NAME}</span>
                        )}
                    </div>
                   <button
                   onClick={onDisconnect}
                   className="w-full flex items-center justify-center space-x-2 bg-slate-800 text-red-400 px-4 py-2 rounded-lg font-semibold"
                 >
                   <LogOut size={18} />
                   <span>Disconnect</span>
                 </button>
               </div>
            ) : (
              <button
                onClick={() => { onConnect(); setIsOpen(false); }}
                className="w-full flex items-center justify-center space-x-2 bg-primary text-white px-4 py-2 rounded-lg font-semibold"
              >
                <Wallet size={18} />
                <span>Connect Wallet</span>
              </button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

// --- 2. Home Page ---
const Home: React.FC<{ onNavigate: (page: PageView) => void }> = ({ onNavigate }) => (
  <div className="flex flex-col items-center justify-center text-center py-20 px-4">
    
    <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white via-secondary to-primary">
      Rent Digital Goods. <br /> Own Moments.
    </h1>
    <p className="text-slate-400 text-lg md:text-xl max-w-2xl mb-10 leading-relaxed">
      Discover and rent unique NFT utilities, skins, and access keys. 
      List your assets with instant AI suggestions and start earning.
    </p>
    <div className="flex flex-col sm:flex-row gap-4">
      <button 
        onClick={() => onNavigate('MARKETPLACE')}
        className="px-8 py-4 bg-primary hover:bg-indigo-500 text-white rounded-xl font-bold text-lg shadow-lg shadow-primary/25 transition-all hover:scale-105"
      >
        Browse Rentals
      </button>
      <button 
        onClick={() => onNavigate('CREATE')}
        className="px-8 py-4 bg-surface hover:bg-slate-700 text-white border border-slate-700 rounded-xl font-bold text-lg transition-all hover:scale-105"
      >
        List an Asset
      </button>
    </div>
    
    <div className="mt-10 w-full max-w-4xl overflow-x-auto">
      <div className="flex items-center gap-3">
        {['Gaming', 'Art', 'Utility', 'Land', 'Music', 'Collectibles'].map((c) => (
          <span key={c} className="px-4 py-2 rounded-full bg-slate-900 border border-slate-700 text-slate-300 text-sm cursor-pointer hover:bg-primary/20 hover:text-white">
            {c}
          </span>
        ))}
      </div>
    </div>

    <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-5xl">
      {[
        { title: "Unique Utilities", desc: "Rent game skins, passes, and tools on demand." },
        { title: "Adaptive Pricing", desc: "AI suggests fair daily rates for your assets." },
        { title: "Fast Settlement", desc: "Simple, transparent flows designed for speed." }
      ].map((item, i) => (
        <div key={i} className="p-6 rounded-2xl bg-slate-800/50 border border-slate-700 backdrop-blur-sm">
          <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
          <p className="text-slate-400">{item.desc}</p>
        </div>
      ))}
    </div>
  </div>
);

// --- 3. Marketplace Page ---
const Marketplace: React.FC<{ 
  nfts: NFT[]; 
  walletAddress: string | null; 
  onRent: (nft: NFT) => void;
  onViewDetails: (nft: NFT) => void;
}> = ({ nfts, walletAddress, onRent, onViewDetails }) => {
  const [filter, setFilter] = useState('ALL');
  
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [priceMin, setPriceMin] = useState<string>('0');
  const [priceMax, setPriceMax] = useState<string>('1');

  const allTags = Array.from(new Set(nfts.flatMap(n => n.tags)));
  const filteredNFTs = nfts.filter(nft => {
    if (filter === 'AVAILABLE' && nft.isRented) return false;
    const price = nft.pricePerDay;
    if (price < parseFloat(priceMin || '0')) return false;
    if (price > parseFloat(priceMax || '1')) return false;
    if (selectedTags.length > 0 && !selectedTags.some(t => nft.tags.includes(t))) return false;
    return true;
  });

  return (
    <div className="py-8">
      <div className="flex justify-between items-center mb-8 px-4">
        <h2 className="text-3xl font-bold text-white">Marketplace</h2>
        <div className="flex space-x-2 bg-slate-800 p-1 rounded-lg">
          {['ALL', 'AVAILABLE'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                filter === f ? 'bg-primary text-white shadow' : 'text-slate-400 hover:text-white'
              }`}
            >
              {f === 'ALL' ? 'All Items' : 'Available Now'}
            </button>
          ))}
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 px-4">
        <aside className="lg:col-span-1 bg-surface border border-slate-700 rounded-xl p-4">
          <div className="mb-4">
            <div className="text-slate-400 text-sm mb-2">Price per day (ETH)</div>
            <div className="flex items-center gap-2">
              <input type="number" step="0.001" value={priceMin} onChange={e => setPriceMin(e.target.value)} className="w-1/2 bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-white" placeholder="Min" />
              <input type="number" step="0.001" value={priceMax} onChange={e => setPriceMax(e.target.value)} className="w-1/2 bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-white" placeholder="Max" />
            </div>
          </div>
          <div>
            <div className="text-slate-400 text-sm mb-2">Tags</div>
            <div className="flex flex-wrap gap-2">
              {allTags.map(t => {
                const active = selectedTags.includes(t);
                return (
                  <button key={t} onClick={() => setSelectedTags(active ? selectedTags.filter(x => x !== t) : [...selectedTags, t])} className={`px-3 py-1 rounded-full text-xs border ${active ? 'bg-primary/20 border-primary text-white' : 'bg-slate-900 border-slate-700 text-slate-300'}`}>{t}</button>
                );
              })}
            </div>
          </div>
        </aside>

        <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredNFTs.map(nft => (
            <NFTCard 
              key={nft.id} 
              nft={nft} 
              onRent={onRent} 
              onViewDetails={onViewDetails}
              isOwner={walletAddress === nft.owner}
              disabled={!walletAddress}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

// --- 4. Create Listing Page (Gemini Integrated) ---
const CreateListing: React.FC<{ 
  wallet: WalletState; 
  onCreate: (nft: Omit<NFT, 'id'>) => void 
}> = ({ wallet, onCreate }) => {
  const [image, setImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    pricePerDay: '',
    tags: ''
  });

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setAnalyzing(true);
    const reader = new FileReader();
    reader.onloadend = async () => {
      const base64 = reader.result as string;
      setImage(base64);

      // Call Gemini Service
      const analysis = await analyzeImageForListing(base64);
      
      setFormData({
        name: analysis.title,
        description: analysis.description,
        pricePerDay: analysis.suggestedPrice.toString(),
        tags: analysis.tags.join(', ')
      });
      setAnalyzing(false);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!image || !wallet.address) return;

    setLoading(true);
    // Simulate transaction delay
    setTimeout(() => {
      onCreate({
        name: formData.name,
        description: formData.description,
        image: image,
        owner: wallet.address!,
        pricePerDay: parseFloat(formData.pricePerDay),
        isRented: false,
        tags: formData.tags.split(',').map(t => t.trim())
      });
      setLoading(false);
    }, 1500);
  };

  if (!wallet.isConnected) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] text-center px-4">
        <Wallet size={64} className="text-slate-600 mb-4" />
        <h2 className="text-2xl font-bold text-white mb-2">Wallet Disconnected</h2>
        <p className="text-slate-400 max-w-md">Please connect your wallet to list your assets on the marketplace.</p>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto py-10 px-4">
      <h2 className="text-3xl font-bold text-white mb-8">List New Asset</h2>
      
      <div className="bg-surface rounded-2xl border border-slate-700 p-6 md:p-8">
        <div className="mb-8">
          <label className="block text-sm font-medium text-slate-400 mb-2">Upload Asset Image</label>
          <div className={`border-2 border-dashed rounded-xl p-8 text-center transition-colors ${
            image ? 'border-primary/50 bg-primary/5' : 'border-slate-700 hover:border-slate-500'
          }`}>
            {image ? (
              <div className="relative">
                <img src={image} alt="Upload preview" className="max-h-64 mx-auto rounded-lg shadow-lg" />
                <button 
                  onClick={() => setImage(null)}
                  className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 shadow-lg hover:bg-red-600"
                >
                  <X size={16} />
                </button>
              </div>
            ) : (
              <label className="cursor-pointer block">
                 <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                 <div className="flex flex-col items-center">
                    <div className="bg-slate-800 p-4 rounded-full mb-3">
                        <PlusCircle size={32} className="text-primary" />
                    </div>
                    <span className="text-white font-medium">Click to upload</span>
                    <span className="text-slate-500 text-sm mt-1">Supports JPG, PNG</span>
                 </div>
              </label>
            )}
          </div>
        </div>

        {analyzing && (
            <div className="flex items-center justify-center p-4 mb-6 bg-indigo-500/10 border border-indigo-500/20 rounded-lg animate-pulse">
                <div className="mr-3 text-indigo-400">✨</div>
                <span className="text-indigo-300 font-medium">Gemini AI is analyzing your asset and suggesting details...</span>
            </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-slate-400 mb-1">Asset Name</label>
            <input 
              type="text" 
              required
              value={formData.name}
              onChange={e => setFormData({...formData, name: e.target.value})}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
              placeholder="e.g. Cyber Blade #001"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-400 mb-1">Description</label>
            <textarea 
              required
              value={formData.description}
              onChange={e => setFormData({...formData, description: e.target.value})}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all h-32 resize-none"
              placeholder="Describe your asset..."
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-400 mb-1">Daily Price (ETH)</label>
              <input 
                type="number" 
                step="0.001"
                required
                value={formData.pricePerDay}
                onChange={e => setFormData({...formData, pricePerDay: e.target.value})}
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                placeholder="0.05"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-400 mb-1">Tags</label>
              <input 
                type="text" 
                required
                value={formData.tags}
                onChange={e => setFormData({...formData, tags: e.target.value})}
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                placeholder="gaming, art, rare"
              />
            </div>
          </div>

          <button 
            type="submit" 
            disabled={loading || analyzing}
            className={`w-full py-4 rounded-xl font-bold text-lg shadow-lg transition-all ${
                loading ? 'bg-slate-700 text-slate-400 cursor-wait' : 'bg-gradient-to-r from-primary to-secondary hover:shadow-primary/30 text-white hover:scale-[1.01]'
            }`}
          >
            {loading ? 'Creating Listing...' : 'List Asset Now'}
          </button>
        </form>
      </div>
    </div>
  );
};

// --- 5. Dashboard ---
const Dashboard: React.FC<{ 
    nfts: NFT[]; 
    walletAddress: string | null;
    onViewDetails: (nft: NFT) => void;
}> = ({ nfts, walletAddress, onViewDetails }) => {
    if (!walletAddress) return <div className="text-center py-20 text-slate-400">Connect wallet to view dashboard.</div>;

    const myListings = nfts.filter(n => n.owner.toLowerCase() === walletAddress.toLowerCase());
    const myRentals = nfts.filter(n => n.renter?.toLowerCase() === walletAddress.toLowerCase());

    return (
        <div className="py-8 px-4">
            <h2 className="text-3xl font-bold text-white mb-8">My Dashboard</h2>
            
            <div className="mb-12">
                <h3 className="text-xl font-semibold text-slate-300 mb-4 flex items-center">
                    <span className="w-2 h-8 bg-primary rounded-full mr-3"></span>
                    My Rented NFTs
                </h3>
                {myRentals.length === 0 ? (
                    <div className="p-8 border border-dashed border-slate-700 rounded-xl text-center text-slate-500">
                        No active rentals. Go to the marketplace to rent some cool assets!
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {myRentals.map(nft => (
                            <NFTCard key={nft.id} nft={nft} onRent={() => {}} onViewDetails={onViewDetails} isOwner={false} disabled={true} />
                        ))}
                    </div>
                )}
            </div>

            <div>
                <h3 className="text-xl font-semibold text-slate-300 mb-4 flex items-center">
                    <span className="w-2 h-8 bg-secondary rounded-full mr-3"></span>
                    My Listings
                </h3>
                {myListings.length === 0 ? (
                    <div className="p-8 border border-dashed border-slate-700 rounded-xl text-center text-slate-500">
                        You haven't listed any assets yet.
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {myListings.map(nft => (
                            <NFTCard key={nft.id} nft={nft} onRent={() => {}} onViewDetails={onViewDetails} isOwner={true} />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

// --- 6. NFT Details Page ---
const NFTDetails: React.FC<{
  nft: NFT;
  wallet: WalletState;
  onRent: (nft: NFT) => void;
  onBack: () => void;
}> = ({ nft, wallet, onRent, onBack }) => {
  // Generate consistent mock history based on NFT ID
  const getMockHistory = useCallback((id: string) => {
    const seed = id.charCodeAt(0);
    const count = (seed % 3) + 2; // 2 to 4 records
    return Array.from({ length: count }).map((_, i) => ({
      renter: `0x${Math.floor(Math.random() * 16777215).toString(16)}...${Math.floor(Math.random() * 65535).toString(16)}`,
      date: new Date(Date.now() - (i + 1) * 86400000 * (seed % 10 + 2)).toLocaleDateString(),
      duration: `${(seed % 5) + 1} days`,
      price: (nft.pricePerDay * ((seed % 5) + 1)).toFixed(3)
    }));
  }, [nft.pricePerDay]);

  const history = getMockHistory(nft.id);
  const isOwner = wallet.address?.toLowerCase() === nft.owner.toLowerCase();
  const disabled = !wallet.isConnected;

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <button 
        onClick={onBack}
        className="flex items-center text-slate-400 hover:text-white mb-8 group transition-colors"
      >
        <ArrowLeft size={20} className="mr-2 group-hover:-translate-x-1 transition-transform" />
        Back to Marketplace
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Left: Image */}
        <div className="space-y-6">
          <div className="relative aspect-square rounded-2xl overflow-hidden border border-slate-700 shadow-2xl shadow-primary/10">
            <img src={nft.image} alt={nft.name} className="w-full h-full object-cover" />
            <div className="absolute top-4 right-4">
              {nft.isRented ? (
                <div className="bg-red-500/90 text-white font-bold px-4 py-2 rounded-full backdrop-blur-sm shadow-lg flex items-center">
                  <span className="w-2 h-2 bg-white rounded-full animate-pulse mr-2"></span>
                  RENTED
                </div>
              ) : (
                <div className="bg-green-500/90 text-white font-bold px-4 py-2 rounded-full backdrop-blur-sm shadow-lg flex items-center">
                   <span className="w-2 h-2 bg-white rounded-full animate-pulse mr-2"></span>
                   AVAILABLE
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right: Info */}
        <div className="flex flex-col">
          <h1 className="text-4xl font-bold text-white mb-2">{nft.name}</h1>
          <div className="flex flex-wrap gap-2 mb-6">
             {nft.tags.map(tag => (
                <span key={tag} className="text-xs uppercase tracking-wider bg-slate-800 text-slate-300 px-3 py-1 rounded-full border border-slate-700">
                  #{tag}
                </span>
             ))}
          </div>

          <p className="text-slate-400 text-lg leading-relaxed mb-8 border-b border-slate-800 pb-8">
            {nft.description}
          </p>

          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="bg-surface p-4 rounded-xl border border-slate-700">
                <span className="text-slate-500 text-sm block mb-1">Owner</span>
                <div className="flex items-center space-x-2 text-primary font-mono">
                    <UserIcon size={16} />
                    <span className="truncate">{nft.owner}</span>
                    {isOwner && <span className="text-xs bg-primary/20 px-2 py-0.5 rounded text-primary-300 ml-2">YOU</span>}
                </div>
            </div>
             <div className="bg-surface p-4 rounded-xl border border-slate-700">
                <span className="text-slate-500 text-sm block mb-1">Price per Day</span>
                <div className="flex items-center space-x-2 text-white font-mono text-xl font-bold">
                    <Coins size={20} className="text-yellow-500" />
                    <span>{nft.pricePerDay} ETH</span>
                </div>
            </div>
          </div>

          {!nft.isRented ? (
             <button
                onClick={() => onRent(nft)}
                disabled={disabled || isOwner}
                className={`w-full py-4 rounded-xl font-bold text-lg mb-10 transition-all ${
                    disabled || isOwner
                    ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
                    : 'bg-primary hover:bg-indigo-500 text-white shadow-lg shadow-primary/25 hover:scale-[1.01]'
                }`}
             >
                {isOwner ? 'Manage Listing' : 'Rent This Asset Now'}
             </button>
          ) : (
            <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-4 mb-10 flex items-start space-x-3">
                <Calendar className="text-orange-400 mt-1" />
                <div>
                    <h4 className="text-orange-400 font-bold">Currently Rented</h4>
                    <p className="text-slate-400 text-sm">Rented by <span className="font-mono text-slate-300">{nft.renter}</span></p>
                    <p className="text-slate-500 text-xs mt-1">Expires: {new Date(nft.rentExpiresAt || 0).toLocaleString()}</p>
                </div>
            </div>
          )}

          {/* History */}
          <div>
            <h3 className="text-xl font-bold text-white mb-4 flex items-center">
                <History className="mr-2 text-slate-400" /> Rental History
            </h3>
            <div className="bg-surface border border-slate-700 rounded-xl overflow-hidden">
                <table className="w-full text-sm text-left">
                    <thead className="bg-slate-800 text-slate-400 uppercase text-xs">
                        <tr>
                            <th className="px-4 py-3">Renter</th>
                            <th className="px-4 py-3">Date</th>
                            <th className="px-4 py-3">Duration</th>
                            <th className="px-4 py-3 text-right">Total</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-700">
                        {history.map((h, i) => (
                            <tr key={i} className="hover:bg-slate-700/30 transition-colors">
                                <td className="px-4 py-3 font-mono text-slate-300 truncate max-w-[100px]">{h.renter}</td>
                                <td className="px-4 py-3 text-slate-400">{h.date}</td>
                                <td className="px-4 py-3 text-slate-400">{h.duration}</td>
                                <td className="px-4 py-3 text-right font-medium text-white">{h.price} ETH</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};


// --- Main App Component ---
export default function App() {
  const [currentPage, setCurrentPage] = useState<PageView>('HOME');
  const [wallet, setWallet] = useState<WalletState>({ isConnected: false, address: null, chainId: null });
  const [nfts, setNfts] = useState<NFT[]>(MOCK_NFTS);
  const [showConfetti, setShowConfetti] = useState(false);
  const [selectedNftId, setSelectedNftId] = useState<string | null>(null);

  // Auto connect and Event Listeners
  useEffect(() => {
    const initWallet = async () => {
      if (window.ethereum) {
        try {
          const accounts = await window.ethereum.request({ method: 'eth_accounts' });
          const chainId = await window.ethereum.request({ method: 'eth_chainId' });
          
          if (accounts.length > 0) {
            setWallet({ isConnected: true, address: accounts[0], chainId });
          }

          // Setup Event Listeners
          window.ethereum.on('accountsChanged', (newAccounts: string[]) => {
            if (newAccounts.length > 0) {
              setWallet(prev => ({ ...prev, isConnected: true, address: newAccounts[0] }));
            } else {
              setWallet({ isConnected: false, address: null, chainId: null });
            }
          });

          window.ethereum.on('chainChanged', (newChainId: string) => {
            setWallet(prev => ({ ...prev, chainId: newChainId }));
          });

        } catch (err) {
          console.error("Wallet initialization error:", err);
        }
      }
    };
    initWallet();

    return () => {
        // Note: window.ethereum removeListener is complex in React generic cleanup without ref, 
        // usually acceptable for singleton app root.
    };
  }, []);

  const connectWallet = async () => {
    if (window.ethereum) {
      try {
        const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
        const chainId = await window.ethereum.request({ method: 'eth_chainId' });
        setWallet({ isConnected: true, address: accounts[0], chainId });
      } catch (err) {
        console.error(err);
        alert("Failed to connect wallet.");
      }
    } else {
      alert("Please install Metamask!");
    }
  };

  const disconnectWallet = () => {
    setWallet({ isConnected: false, address: null, chainId: null });
  };

  const handleCreateListing = (newNft: Omit<NFT, 'id'>) => {
    const nft: NFT = {
      ...newNft,
      id: Math.random().toString(36).substr(2, 9),
    };
    setNfts([...nfts, nft]);
    setCurrentPage('DASHBOARD');
    setShowConfetti(true);
    setTimeout(() => setShowConfetti(false), 3000);
  };

  const handleRent = (nft: NFT) => {
    if (!wallet.isConnected) {
        alert("Please connect your wallet first.");
        return;
    }

    if (wallet.chainId !== EXPECTED_CHAIN_ID) {
        alert(`Please switch your wallet to the ${EXPECTED_NETWORK_NAME} network to proceed.`);
        return;
    }
    
    if (confirm(`Rent ${nft.name} for ${nft.pricePerDay} ETH?`)) {
        // Optimistic update
        const updatedNfts = nfts.map(n => 
            n.id === nft.id 
            ? { ...n, isRented: true, renter: wallet.address!, rentExpiresAt: Date.now() + 86400000 } 
            : n
        );
        setNfts(updatedNfts);
        alert("Rental Successful! Check your dashboard.");
    }
  };

  const handleViewDetails = (nft: NFT) => {
    setSelectedNftId(nft.id);
    setCurrentPage('DETAILS');
  };

  const selectedNft = nfts.find(n => n.id === selectedNftId);

  return (
    <div className="min-h-screen bg-dark text-slate-200 selection:bg-primary/30">
      <Navbar 
        wallet={wallet} 
        onConnect={connectWallet} 
        onDisconnect={disconnectWallet}
        onNavigate={setCurrentPage}
        currentPage={currentPage}
      />

      <main className="pt-20 pb-10 max-w-7xl mx-auto min-h-screen">
        {showConfetti && (
            <div className="fixed inset-0 pointer-events-none z-50 flex items-center justify-center">
                <div className="bg-green-500 text-white px-6 py-3 rounded-full shadow-2xl animate-bounce font-bold">
                    🎉 Asset Listed Successfully!
                </div>
            </div>
        )}

        {currentPage === 'HOME' && <Home onNavigate={setCurrentPage} />}
        {currentPage === 'MARKETPLACE' && (
            <Marketplace 
                nfts={nfts} 
                walletAddress={wallet.address} 
                onRent={handleRent}
                onViewDetails={handleViewDetails} 
            />
        )}
        {currentPage === 'CREATE' && <CreateListing wallet={wallet} onCreate={handleCreateListing} />}
        {currentPage === 'DASHBOARD' && (
            <Dashboard 
                nfts={nfts} 
                walletAddress={wallet.address} 
                onViewDetails={handleViewDetails}
            />
        )}
        {currentPage === 'DETAILS' && selectedNft && (
            <NFTDetails 
                nft={selectedNft} 
                wallet={wallet} 
                onRent={handleRent} 
                onBack={() => setCurrentPage('MARKETPLACE')} 
            />
        )}
      </main>

      <footer className="border-t border-slate-800 bg-dark py-8 text-center text-slate-500 text-sm">
        <p>&copy; 2025 Grid. All rights reserved.</p>
        <p className="mt-2">Crafted uniquely with React</p>
      </footer>
    </div>
  );
}