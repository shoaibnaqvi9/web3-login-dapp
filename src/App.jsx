import { useAccount, useConnect, useDisconnect } from 'wagmi';

function App() {
  const { address, isConnected } = useAccount();
  const { connect, connectors, error, isLoading, pendingConnector } = useConnect();
  const { disconnect } = useDisconnect();

  return (
    <main className="bg-dark text-light min-vh-100">
      <div className="container py-4 d-flex justify-content-center">
        {isConnected ? (
          <div className="text-center">
            <div className="alert alert-success mb-3" role="alert">
              Connected as <b>{address}</b>
            </div>
            <button className="btn btn-outline-light w-100" onClick={() => disconnect()}>
              Disconnect
            </button>
          </div>
        ) : (
          <div>
            <p className="text-secondary text-center mb-3">Select a wallet to connect</p>
            <div className="d-flex flex-wrap gap-2 justify-content-center">
              {connectors.map((connector) => {
                const isPending = isLoading && pendingConnector?.id === connector.id;
                return (
                  <button
                    key={connector.id}
                    className="btn btn-primary d-flex align-items-center gap-2"
                    onClick={() => connect({ connector })}
                    disabled={!connector.ready || isPending}
                  >
                    <span>{connector.name}</span>
                    {isPending && (
                      <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                    )}
                  </button>
                );
              })}
            </div>

            {error && (
              <div className="alert alert-danger mt-3 mb-0" role="alert">
                {error.message}
              </div>
            )}
          </div>
        )}
      </div>
    </main>
  );
}

export default App;
