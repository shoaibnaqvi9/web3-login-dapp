import { configureChains, createConfig } from 'wagmi';
import { mainnet } from 'wagmi/chains';
import { publicProvider } from 'wagmi/providers/public';
import { MetaMaskConnector } from 'wagmi/connectors/metaMask';
import { WalletConnectConnector } from 'wagmi/connectors/walletConnect';

const projectId = import.meta.env.VITE_WALLETCONNECT_PROJECT_ID;
if (!projectId) {
  throw new Error('VITE_WALLETCONNECT_PROJECT_ID is not set. Add it to your .env file.');
}

// Configure chains and providers for Wagmi
// chains - array of supported blockchain networks
// publicClient - used for reading blockchain data via public RPC
// webSocketPublicClient - provides real-time event subscriptions via WebSocket
const { chains, publicClient, webSocketPublicClient } = configureChains(
  [mainnet],
  [publicProvider()]
);

// Export a Wagmi configuration instance. Must reeplace 'WALLETCONNECT_PROJECT_ID' with a valid project ID to
export const wagmiConfig = createConfig({
  autoConnect: true,
  connectors: [
    // MetaMask connector allows to connect MetaMask browser extension
    new MetaMaskConnector({ 
      chains 
    }),
    // WalletConnect protocol with QR code modal
    new WalletConnectConnector({
      chains,
      options: {
        projectId,  // unique identifier for WalletConnect (obtain from walletconnect.com)
        showQrModal: true,
      },
    }),
  ],
  publicClient,   // used for reading blockchain data
  webSocketPublicClient,  // provides real-time event subscriptions via WebSocket
});
