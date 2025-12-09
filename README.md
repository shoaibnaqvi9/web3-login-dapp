# Web3 Login (Wagmi + Vite + React)

A minimal React app that demonstrates wallet login using Wagmi, WalletConnect, MetaMask, and Coinbase Wallet. It ships with a dark Bootstrap theme and is configured to run locally on port 3000.

## Prerequisites
- Node.js 16+ (18+ recommended)
- npm (or another Node package manager)

## Getting started
1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the dev server (served at http://localhost:3000):
   ```bash
   npm run dev
   ```
3. Build for production:
   ```bash
   npm run build
   ```
4. Preview the production build:
   ```bash
   npm run preview
   ```

## Notes
- WalletConnect is preconfigured with a demo `projectId` in `src/wagmiConfig.js`; replace it with your own for production use.
- To use Sepolia in addition to mainnet, add `sepolia` to the `configureChains` call in `src/wagmiConfig.js` (import it from `wagmi/chains` and include it in the chain list). 
