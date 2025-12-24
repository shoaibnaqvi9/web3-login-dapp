import { useState, useEffect } from 'react';
import { useAccount, useConnect, useDisconnect } from 'wagmi';

function App() {
  // 1. State for Hydration (prevents UI flickering/errors)
  const [mounted, setMounted] = useState(false);

  // 2. Wagmi Hooks
  const { address, isConnected } = useAccount();
  const { connect, connectors, error, isLoading, pendingConnector } = useConnect();
  const { disconnect } = useDisconnect();

  // 3. Helper function to shorten address
  const shortenAddress = (addr) => 
    addr ? `${addr.slice(0, 6)}...${addr.slice(-4)}` : '';

  // 4. Handle Mounting
  useEffect(() => {
    setMounted(true);
  }, []);

  // Prevent rendering until mounted to avoid "Hydration" mismatch
  if (!mounted) return null;

  return (
    <main className="bg-dark text-light min-vh-100 d-flex align-items-center">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-6 col-lg-4 p-4 border border-secondary rounded shadow-lg bg-black">
            <h2 className="text-center mb-4">Web3 Login</h2>

            {!isConnected ? (
              /* --- LOGIN VIEW --- */
              <div className="d-grid gap-3">
                <p className="text-secondary text-center small">Select a Wallet to connect</p>
                {connectors.map((connector) => (
                  <button
                    key={connector.id}
                    className="btn btn-outline-primary btn-lg d-flex align-items-center justify-content-between"
                    disabled={!connector.ready || isLoading}
                    onClick={() => connect({ connector })}
                  >
                    <span>{connector.name}</span>
                    {isLoading && connector.id === pendingConnector?.id && (
                      <span className="spinner-border spinner-border-sm"></span>
                    )}
                  </button>
                ))}
                
                {error && (
                  <div className="alert alert-danger mt-2 small p-2 text-center">
                    {error.message}
                  </div>
                )}
              </div>
            ) : (
              /* --- CONNECTED VIEW --- */
              <div className="text-center">
                <div className="mb-4">
                  <span className="badge bg-success mb-2">Connected</span>
                  <h4 className="font-monospace text-info">{shortenAddress(address)}</h4>
                </div>
                
                <button 
                  className="btn btn-danger w-100 py-2" 
                  onClick={() => disconnect()}
                >
                  <i className="bi bi-box-arrow-right me-2"></i>
                  Disconnect Wallet
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}

export default App;