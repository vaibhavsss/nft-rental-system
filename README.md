# Grid — NFT Rentals Reimagined

A modern NFT rental marketplace built with React + Vite. Browse, list, and rent digital assets with a unique black/dark‑green gothic style and a clean marketplace experience. AI assists listing creation with auto‑suggested titles, descriptions, tags, and pricing.

## Features
- Marketplace grid with filters
  - Availability, price range, and tag selection
  - Responsive layout with sidebar filters
- Asset details
  - Owner, price per day, tags, and rental history
  - Rent action with wallet/network checks and optimistic UI updates
- Create listing
  - Upload image and get AI suggestions via Gemini
  - Prefilled form for quick listing
- Dashboard
  - My Rented NFTs and My Listings
- Theming
  - Black + dark green palette
  - Century Gothic sitewide font

## Tech Stack
- React 19, TypeScript, Vite
- Tailwind (via CDN config in `index.html`)
- Icons: `lucide-react`
- AI: `@google/genai` (Gemini)

## Quick Start

Prerequisites: Node.js (LTS recommended)

```bash
npm install
npm run dev
```

By default the dev server attempts `http://localhost:3000`. If port `3000` is busy, Vite will switch to `3001`:
- Local: `http://localhost:3001/`

## Environment

Gemini requires an API key:
- Create `.env.local` in the project root
- Add:
```
GEMINI_API_KEY=YOUR_KEY_HERE
```

This is read in `vite.config.ts` and injected as `process.env.GEMINI_API_KEY` (and `process.env.API_KEY`) for `@google/genai`.

## Scripts
- `npm run dev` — start development server
- `npm run build` — production build
- `npm run preview` — serve built assets locally

## Project Structure
```
.
├─ index.html              # Tailwind CDN config, fonts, global styles
├─ index.tsx               # React entry
├─ App.tsx                 # App shell, pages, routing state
├─ components/
│  └─ NFTCard.tsx          # Marketplace item card
├─ services/
│  ├─ mockData.ts          # Marketplace seed data (Pokémon + popular NFTs)
│  └─ geminiService.ts     # Image analysis for listing creation
├─ types.ts                # NFT, WalletState, PageView, analysis types
├─ vite.config.ts          # Vite + env injection, alias
├─ index.css               # Subtle global background/effects
└─ tsconfig.json
```

## Core Flows
- Wallet connection and network
  - Expects Sepolia (`chainId 0xaa36a7`)
  - `App.tsx` checks wallet connection and network before renting
- Renting
  - Confirmation dialog then optimistic update (`isRented`, `renter`, `rentExpiresAt`)
  - Update is visible in Dashboard and Details
- Create listing
  - Upload image, call Gemini via `analyzeImageForListing()`, prefill form
  - Submit adds to `MOCK_NFTS` and navigates to Dashboard

## Theming
- Palette and fonts defined in `index.html`:
  - Colors: `primary #14532d`, `secondary #0a3a29`, `dark #000000`, `surface #0b0f0d`
  - Fonts: Century Gothic for body and headings
- Global effects in `index.css`:
  - Subtle noise overlay
  - Gentle radial green glows

## Mock Data
- Pokémon TCG cards with official high‑res images:
  - Pikachu, Charizard (rented), Blastoise, Venusaur
- Popular NFT themes (BAYC, Azuki, Pudgy Penguins, Doodles, Moonbirds, Clone X, DeGods, Cool Cats, CryptoPunks, OnChainMonkey, Chromie Squiggle, MAYC)
- Images use seeded `picsum.photos` to avoid CORS/ORB blocks

## Flowchart

```mermaid
flowchart TD
  A[App mounted] --> B[Navbar]
  B -->|Navigate| C[Home]
  B -->|Navigate| D[Marketplace]
  B -->|Navigate| E[Create Listing]
  B -->|Navigate| F[Dashboard]
  B -->|Connect Wallet| G[Wallet State]

  C -->|CTA: Browse Rentals| D
  C -->|CTA: List an Asset| E

  subgraph M[Marketplace]
    D --> M1[Filters: Availability, Price Min/Max, Tags]
    M1 --> M2[NFT Grid]
    M2 -->|Click card| H[NFT Details]
    M2 -->|Click Rent| R1[handleRent()]
  end

  subgraph CL[Create Listing]
    E --> CL1[Upload Image]
    CL1 --> CL2[analyzeImageForListing()]
    CL2 --> CL3[Prefill Form: title, desc, price, tags]
    CL3 -->|Submit| CL4[handleCreateListing()]
  end

  subgraph DB[Dashboard]
    F --> DB1[My Rented NFTs]
    F --> DB2[My Listings]
    DB1 -->|Click card| H
    DB2 -->|Click card| H
  end

  subgraph ND[NFT Details]
    H --> ND1[Info: owner, price, tags, history]
    ND1 -->|Rent| R1
    ND1 -->|Back| D
  end

  R1 --> R2{Wallet connected?}
  R2 -- No --> R3[Alert: Connect wallet]
  R2 -- Yes --> R4{Network Sepolia?}
  R4 -- No --> R5[Alert: Switch network]
  R4 -- Yes --> R6{Confirm rent?}
  R6 -- No --> R7[Cancel]
  R6 -- Yes --> R8[Optimistic update: mark rented, set expiry]
  R8 --> F
  R8 --> H

  CL4 --> L1[Add new NFT with id]
  L1 --> L2[Navigate to Dashboard]
  L2 --> L3[Show success confetti]

  S1[services/mockData.ts → MOCK_NFTS] --> A
  S2[services/geminiService.ts → analyzeImageForListing] --> CL2
  T1[types.ts → NFT, PageView, WalletState] --> A
```

## Troubleshooting
- Dev server not at `3000`
  - If `3000` is in use, Vite switches to `3001`. Use the printed URL in the terminal.
- Images blocked by ORB/CORS
  - Use seeded `picsum.photos` or trusted CDN/IPFS links
- Wallet not detected
  - Install MetaMask or ensure `window.ethereum` is available

## License
MIT
