import { configureChains, createConfig } from 'wagmi';
import { mainnet } from 'wagmi/chains';
import { publicProvider } from 'wagmi/providers/public';
import { MetaMaskConnector } from 'wagmi/connectors/metaMask';
import { WalletConnectConnector } from 'wagmi/connectors/walletConnect';

const { chains, publicClient, webSocketPublicClient } = configureChains(
  [mainnet],
  [publicProvider()]
);

// Export a Wagmi configuration instance. Must reeplace 'WALLETCONNECT_PROJECT_ID' with a valid project ID to
export const wagmiConfig = createConfig({
  autoConnect: true,
  connectors: [
    new MetaMaskConnector({ 
      chains 
    }),
    new WalletConnectConnector({
      chains,
      options: {
        projectId: 'WALLETCONNECT_PROJECT_ID',
        showQrModal: true,
      },
    }),
  ],
  publicClient,
  webSocketPublicClient,
});