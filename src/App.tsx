import React, { useState } from "react";
import { Wallet, LogOut, Coins, Fingerprint, Link } from "lucide-react";
import "./index.css";
import { ethers } from "ethers";

declare global {
  interface Window {
    ethereum?: any;
  }
}

function App() {
  const [account, setAccount] = useState<string | null>(null);
  const [balance, setBalance] = useState<string | null>(null);
  const [isConnecting, setIsConnecting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const connectWallet = async () => {
    setIsConnecting(true);
    setError(null);

    try {
      // Check if MetaMask is installed
      if (typeof window.ethereum === "undefined") {
        throw new Error(
          "MetaMask is not installed. Please install it to use this app.",
        );
      }

      const provider = new ethers.BrowserProvider(window.ethereum);

      // Request account access
      const account = await provider.send("eth_requestAccounts", []);
      setAccount(account[0]);

      // Get balance
      const bal = await provider.getBalance(account[0]);
      const eth = ethers.formatEther(bal);

      setBalance(eth);

      const network = await provider.getNetwork();
      console.log(
        `Connected to network: ${network.name} (chainId: ${network.chainId})`,
      );
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Failed to connect wallet.");
    } finally {
      setIsConnecting(false);
    }
  };

  const disconnectWallet = () => {
    setAccount(null);
    setBalance(null);
  };

  if (account) {
    return (
      <div className="app-container dashboard">
        <header className="header">
          <div className="brand">
            <MetaMaskLogo />
            <h2>Web3 Dashboard</h2>
          </div>
          <button onClick={disconnectWallet} className="btn-secondary">
            <LogOut size={18} />
            Disconnect
          </button>
        </header>

        <main className="card">
          <h3>
            <Wallet className="icon-header" size={24} />
            Your Wallet Overview
          </h3>
          <div className="info-row">
            <span className="label">
              <Fingerprint size={16} />
              Address
            </span>
            <span className="value address">{account}</span>
          </div>
          <div className="info-row">
            <span className="label">
              <Coins size={16} />
              ETH Balance
            </span>
            <span className="value highlight">{balance} ETH</span>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="app-container login">
      <div className="card login-card">
        <MetaMaskLogo size={80} />
        <h1>Welcome to Web3</h1>
        <p>Connect your wallet to view your address and balance.</p>

        {error && <div className="error-msg">{error}</div>}

        <button
          onClick={connectWallet}
          disabled={isConnecting}
          className="btn-primary"
        >
          <Link className="icon-btn" size={20} />
          {isConnecting ? "Connecting..." : "Connect MetaMask"}
        </button>
      </div>
    </div>
  );
}

// Simple inline SVG component for the MetaMask fox logo
function MetaMaskLogo({ size = 40 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 507.83 470.86"
      xmlns="http://www.w3.org/2000/svg"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polygon
        fill="#e2761b"
        stroke="#e2761b"
        points="482.09 0.5 284.32 147.38 320.9 60.72 482.09 0.5"
      />
      <polygon
        fill="#e4761b"
        stroke="#e4761b"
        points="25.54 0.5 221.72 148.77 186.93 60.72 25.54 0.5"
      />
      <polygon
        fill="#e4761b"
        stroke="#e4761b"
        points="410.93 340.97 358.26 421.67 470.96 452.67 503.36 342.76 410.93 340.97"
      />
      <polygon
        fill="#e4761b"
        stroke="#e4761b"
        points="4.67 342.76 36.87 452.67 149.57 421.67 96.9 340.97 4.67 342.76"
      />
      <polygon
        fill="#e4761b"
        stroke="#e4761b"
        points="143.21 204.62 111.8 252.13 223.7 257.1 219.73 136.85 143.21 204.62"
      />
      <polygon
        fill="#e4761b"
        stroke="#e4761b"
        points="364.42 204.62 286.91 135.46 284.32 257.1 396.03 252.13 364.42 204.62"
      />
      <polygon
        fill="#e4761b"
        stroke="#e4761b"
        points="149.57 421.67 216.75 388.87 158.71 343.55 149.57 421.67"
      />
      <polygon
        fill="#e4761b"
        stroke="#e4761b"
        points="290.88 388.87 358.26 421.67 348.92 343.55 290.88 388.87"
      />
      <polygon
        fill="#d7c1b3"
        stroke="#d7c1b3"
        points="358.26 421.67 290.88 388.87 296.25 432.8 295.65 451.28 358.26 421.67"
      />
      <polygon
        fill="#d7c1b3"
        stroke="#d7c1b3"
        points="149.57 421.67 212.18 451.28 211.78 432.8 216.75 388.87 149.57 421.67"
      />
      <polygon
        fill="#233447"
        stroke="#233447"
        points="213.17 314.54 157.12 298.04 196.67 279.95 213.17 314.54"
      />
      <polygon
        fill="#233447"
        stroke="#233447"
        points="294.46 314.54 310.96 279.95 350.71 298.04 294.46 314.54"
      />
      <polygon
        fill="#cd6116"
        stroke="#cd6116"
        points="149.57 421.67 159.11 340.97 96.9 342.76 149.57 421.67"
      />
      <polygon
        fill="#cd6116"
        stroke="#cd6116"
        points="348.72 340.97 358.26 421.67 410.93 342.76 348.72 340.97"
      />
      <polygon
        fill="#cd6116"
        stroke="#cd6116"
        points="396.03 252.13 284.32 257.1 294.66 314.54 311.16 279.95 350.91 298.04 396.03 252.13"
      />
      <polygon
        fill="#cd6116"
        stroke="#cd6116"
        points="157.12 298.04 196.87 279.95 213.17 314.54 223.7 257.1 111.8 252.13 157.12 298.04"
      />
      <polygon
        fill="#e4751f"
        stroke="#e4751f"
        points="111.8 252.13 158.71 343.55 157.12 298.04 111.8 252.13"
      />
      <polygon
        fill="#e4751f"
        stroke="#e4751f"
        points="350.91 298.04 348.92 343.55 396.03 252.13 350.91 298.04"
      />
      <polygon
        fill="#e4751f"
        stroke="#e4751f"
        points="223.7 257.1 213.17 314.54 226.29 382.31 229.27 293.07 223.7 257.1"
      />
      <polygon
        fill="#e4751f"
        stroke="#e4751f"
        points="284.32 257.1 278.96 292.87 281.34 382.31 294.66 314.54 284.32 257.1"
      />
      <polygon
        fill="#f6851b"
        stroke="#f6851b"
        points="294.66 314.54 281.34 382.31 290.88 388.87 348.92 343.55 350.91 298.04 294.66 314.54"
      />
      <polygon
        fill="#f6851b"
        stroke="#f6851b"
        points="157.12 298.04 158.71 343.55 216.75 388.87 226.29 382.31 213.17 314.54 157.12 298.04"
      />
      <polygon
        fill="#c0ad9e"
        stroke="#c0ad9e"
        points="295.65 451.28 296.25 432.8 291.28 428.42 216.35 428.42 211.78 432.8 212.18 451.28 149.57 421.67 171.43 439.55 215.75 470.36 291.88 470.36 336.4 439.55 358.26 421.67 295.65 451.28"
      />
      <polygon
        fill="#161616"
        stroke="#161616"
        points="290.88 388.87 281.34 382.31 226.29 382.31 216.75 388.87 211.78 432.8 216.35 428.42 291.28 428.42 296.25 432.8 290.88 388.87"
      />
      <polygon
        fill="#763d16"
        stroke="#763d16"
        points="490.44 156.92 507.33 75.83 482.09 0.5 290.88 142.41 364.42 204.62 468.37 235.03 491.43 208.2 481.49 201.05 497.39 186.54 485.07 177 500.97 164.87 490.44 156.92"
      />
      <polygon
        fill="#763d16"
        stroke="#763d16"
        points="0.5 75.83 17.39 156.92 6.66 164.87 22.56 177 10.44 186.54 26.34 201.05 16.4 208.2 39.26 235.03 143.21 204.62 216.75 142.41 25.54 0.5 0.5 75.83"
      />
      <polygon
        fill="#f6851b"
        stroke="#f6851b"
        points="468.37 235.03 364.42 204.62 396.03 252.13 348.92 343.55 410.93 342.76 503.36 342.76 468.37 235.03"
      />
      <polygon
        fill="#f6851b"
        stroke="#f6851b"
        points="143.21 204.62 39.26 235.03 4.67 342.76 96.9 342.76 158.71 343.55 111.8 252.13 143.21 204.62"
      />
      <polygon
        fill="#f6851b"
        stroke="#f6851b"
        points="284.32 257.1 290.88 142.41 321.1 60.72 186.93 60.72 216.75 142.41 223.7 257.1 226.09 293.27 226.29 382.31 281.34 382.31 281.74 293.27 284.32 257.1"
      />
    </svg>
  );
}

export default App;
