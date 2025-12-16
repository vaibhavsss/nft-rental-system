import { NFT } from "../types";

export const MOCK_NFTS: NFT[] = [
  {
    id: "1",
    name: "Pikachu — Base Set Holo",
    description: "Classic Pokémon TCG card in pristine digital condition.",
    image: "https://images.pokemontcg.io/base1/58_hires.png",
    owner: "0x123...abc",
    pricePerDay: 0.02,
    isRented: false,
    tags: ["pokemon", "card", "collectible"]
  },
  {
    id: "2",
    name: "Charizard — Base Set Holo",
    description: "Iconic Charizard holographic card for display and trading.",
    image: "https://images.pokemontcg.io/base1/4_hires.png",
    owner: "0x456...def",
    pricePerDay: 0.05,
    isRented: true,
    renter: "0x789...ghi",
    rentExpiresAt: Date.now() + 86400000,
    tags: ["pokemon", "card", "rare"]
  },
  {
    id: "3",
    name: "Blastoise — Base Set Holo",
    description: "Foundational TCG piece with a strong collector following.",
    image: "https://images.pokemontcg.io/base1/2_hires.png",
    owner: "0xabc...789",
    pricePerDay: 0.03,
    isRented: false,
    tags: ["pokemon", "card"]
  },
  {
    id: "4",
    name: "Venusaur — Base Set Holo",
    description: "Classic starter evolution in holo format.",
    image: "https://images.pokemontcg.io/base1/15_hires.png",
    owner: "0x999...zzz",
    pricePerDay: 0.025,
    isRented: false,
    tags: ["pokemon", "card"]
  },
  {
    id: "5",
    name: "Bored Ape Yacht Club #1234",
    description: "Playful primate avatar from a flagship PFP collection.",
    image: "https://picsum.photos/seed/bayc/800/800",
    owner: "0x111...222",
    pricePerDay: 0.08,
    isRented: false,
    tags: ["pfp", "bayc", "art"]
  },
  {
    id: "6",
    name: "Azuki #2104",
    description: "Stylized anime character with streetwear aesthetics.",
    image: "https://picsum.photos/seed/azuki/800/800",
    owner: "0x333...444",
    pricePerDay: 0.06,
    isRented: false,
    tags: ["azuki", "anime", "art"]
  },
  {
    id: "7",
    name: "Pudgy Penguin #7520",
    description: "Adorable penguin character with chill vibes.",
    image: "https://picsum.photos/seed/pudgy/800/800",
    owner: "0x555...666",
    pricePerDay: 0.02,
    isRented: false,
    tags: ["pudgy", "pfp"]
  },
  {
    id: "8",
    name: "Doodles #4315",
    description: "Pastel doodle artwork with playful personality.",
    image: "https://picsum.photos/seed/doodles/800/800",
    owner: "0x777...888",
    pricePerDay: 0.025,
    isRented: false,
    tags: ["doodles", "art"]
  },
  {
    id: "9",
    name: "Moonbirds #8888",
    description: "Pixel‑owl character from the Moonbirds collection.",
    image: "https://picsum.photos/seed/moonbirds/800/800",
    owner: "0xaaa...bbb",
    pricePerDay: 0.035,
    isRented: false,
    tags: ["moonbirds", "pfp"]
  },
  {
    id: "10",
    name: "Clone X #1345",
    description: "3D avatar with fashion‑tech aesthetic.",
    image: "https://picsum.photos/seed/clonex/800/800",
    owner: "0xccc...ddd",
    pricePerDay: 0.04,
    isRented: false,
    tags: ["clonex", "avatar"]
  },
  {
    id: "11",
    name: "DeGods #999",
    description: "Bold art style with mythic motifs.",
    image: "https://picsum.photos/seed/degods/800/800",
    owner: "0xeee...fff",
    pricePerDay: 0.03,
    isRented: false,
    tags: ["degods", "art"]
  },
  {
    id: "12",
    name: "Cool Cats #242",
    description: "Cartoon cat avatar from a cozy collection.",
    image: "https://picsum.photos/seed/coolcats/800/800",
    owner: "0x111...999",
    pricePerDay: 0.02,
    isRented: false,
    tags: ["coolcats", "pfp"]
  },
  {
    id: "13",
    name: "CryptoPunk #5822",
    description: "Pixel punk icon — on‑chain OG.",
    image: "https://picsum.photos/seed/cryptopunk/800/800",
    owner: "0x222...888",
    pricePerDay: 0.07,
    isRented: false,
    tags: ["cryptopunks", "pixel"]
  },
  {
    id: "14",
    name: "OnChainMonkey #5050",
    description: "On‑chain generative monkey artwork.",
    image: "https://picsum.photos/seed/ocm/800/800",
    owner: "0x333...777",
    pricePerDay: 0.015,
    isRented: false,
    tags: ["ocm", "art"]
  },
  {
    id: "15",
    name: "Chromie Squiggle #123",
    description: "Generative squiggle with vivid gradients.",
    image: "https://picsum.photos/seed/squiggle/800/800",
    owner: "0x444...666",
    pricePerDay: 0.025,
    isRented: false,
    tags: ["artblocks", "generative"]
  },
  {
    id: "16",
    name: "Mutant Ape Yacht Club #567",
    description: "Twisted variant from the mutant collection.",
    image: "https://picsum.photos/seed/mayc/800/800",
    owner: "0x555...555",
    pricePerDay: 0.03,
    isRented: false,
    tags: ["mayc", "art"]
  }
];
