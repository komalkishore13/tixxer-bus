// ===== WEB3 / METAMASK INTEGRATION =====

const SEPOLIA_CHAIN_ID = '0xaa36a7'; // 11155111
const SEPOLIA_CHAIN_ID_DECIMAL = 11155111;
const RECEIVER_ADDRESS = '0x04d4DA8938e56C954DCf2Fa4d649B143e8F9541A';

// Wallet state
let walletState = {
  connected: false,
  account: null,
  onSepolia: false
};

// ===== DOM REFS =====
function getWalletBtn() { return document.getElementById('btnWallet'); }
function getNetworkBanner() { return document.getElementById('networkBanner'); }

// ===== CONNECT WALLET =====
async function connectWallet() {
  // 1. Check MetaMask exists
  if (typeof window.ethereum === 'undefined') {
    showToast('MetaMask not detected. Please install MetaMask.');
    return null;
  }

  try {
    // 2. Request accounts
    const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });

    if (!accounts || accounts.length === 0) {
      showToast('No accounts found. Please unlock MetaMask.');
      return null;
    }

    const account = accounts[0];
    walletState.connected = true;
    walletState.account = account;

    // 3. Check network
    await checkNetwork();

    // 4. Update UI
    updateWalletUI();

    return account;
  } catch (err) {
    if (err.code === 4001) {
      showToast('Connection rejected by user');
    } else {
      showToast('Failed to connect wallet');
    }
    return null;
  }
}

// ===== CHECK NETWORK =====
async function checkNetwork() {
  try {
    const chainId = await window.ethereum.request({ method: 'eth_chainId' });
    walletState.onSepolia = chainId === SEPOLIA_CHAIN_ID;
    updateNetworkBanner();
  } catch {
    walletState.onSepolia = false;
    updateNetworkBanner();
  }
}

// ===== SWITCH TO SEPOLIA =====
async function switchToSepolia() {
  try {
    await window.ethereum.request({
      method: 'wallet_switchEthereumChain',
      params: [{ chainId: SEPOLIA_CHAIN_ID }]
    });
  } catch (err) {
    // 4902 = chain not added yet
    if (err.code === 4902) {
      try {
        await window.ethereum.request({
          method: 'wallet_addEthereumChain',
          params: [{
            chainId: SEPOLIA_CHAIN_ID,
            chainName: 'Sepolia Testnet',
            nativeCurrency: { name: 'SepoliaETH', symbol: 'ETH', decimals: 18 },
            rpcUrls: ['https://rpc.sepolia.org'],
            blockExplorerUrls: ['https://sepolia.etherscan.io']
          }]
        });
      } catch {
        showToast('Failed to add Sepolia network');
      }
    } else if (err.code === 4001) {
      showToast('Network switch rejected by user');
    } else {
      showToast('Failed to switch network');
    }
  }
}

// ===== UPDATE WALLET BUTTON UI =====
function updateWalletUI() {
  const btn = getWalletBtn();
  if (!btn) return;

  if (walletState.connected && walletState.account) {
    const short = walletState.account.slice(0, 6) + '...' + walletState.account.slice(-4);
    const networkDot = walletState.onSepolia ? 'connected' : 'wrong-network';

    btn.innerHTML = `
      <span class="wallet-dot ${networkDot}"></span>
      <span class="wallet-address">${short}</span>
      <span class="wallet-network">${walletState.onSepolia ? 'Sepolia' : 'Wrong Network'}</span>
    `;
    btn.classList.add('wallet-connected');
  } else {
    btn.innerHTML = `<span class="wallet-dot"></span>Connect Wallet`;
    btn.classList.remove('wallet-connected');
  }
}

// ===== NETWORK WARNING BANNER =====
function updateNetworkBanner() {
  const banner = getNetworkBanner();
  if (!banner) return;

  if (walletState.connected && !walletState.onSepolia) {
    banner.classList.remove('hidden');
  } else {
    banner.classList.add('hidden');
  }
}

// ===== DISCONNECT HANDLING =====
function handleDisconnect() {
  walletState.connected = false;
  walletState.account = null;
  walletState.onSepolia = false;
  updateWalletUI();
  updateNetworkBanner();
}

// ===== PAYMENT (stub — not wired yet) =====
async function payWithMetaMask(amountETH) {
  if (!walletState.connected) {
    const account = await connectWallet();
    if (!account) throw new Error('Wallet not connected');
  }

  if (!walletState.onSepolia) {
    throw new Error('Please switch to Sepolia testnet before paying');
  }

  const amountWei = ethers.parseEther(amountETH.toString());

  const txHash = await window.ethereum.request({
    method: 'eth_sendTransaction',
    params: [{
      from: walletState.account,
      to: RECEIVER_ADDRESS,
      value: '0x' + amountWei.toString(16)
    }]
  });

  return txHash;
}

// ===== INIT LISTENERS =====
document.addEventListener('DOMContentLoaded', () => {
  const btnWallet = getWalletBtn();
  const banner = getNetworkBanner();

  // Wallet button click
  if (btnWallet) {
    btnWallet.addEventListener('click', async () => {
      if (walletState.connected) {
        // Already connected — if wrong network, offer to switch
        if (!walletState.onSepolia) {
          await switchToSepolia();
          await checkNetwork();
          updateWalletUI();
        } else {
          showToast(`Connected: ${walletState.account.slice(0, 6)}...${walletState.account.slice(-4)}`);
        }
      } else {
        const account = await connectWallet();
        if (account) {
          showToast('Wallet connected!');
        }
      }
    });
  }

  // Banner "Switch Network" button
  if (banner) {
    const switchBtn = banner.querySelector('#btnSwitchNetwork');
    if (switchBtn) {
      switchBtn.addEventListener('click', async () => {
        await switchToSepolia();
        await checkNetwork();
        updateWalletUI();
      });
    }
  }

  // Auto-detect if already connected
  if (window.ethereum) {
    window.ethereum.request({ method: 'eth_accounts' }).then(async (accounts) => {
      if (accounts.length > 0) {
        walletState.connected = true;
        walletState.account = accounts[0];
        await checkNetwork();
        updateWalletUI();
      }
    });

    // Listen for account changes
    window.ethereum.on('accountsChanged', async (accounts) => {
      if (accounts.length > 0) {
        walletState.connected = true;
        walletState.account = accounts[0];
        await checkNetwork();
        updateWalletUI();
        showToast('Account changed');
      } else {
        handleDisconnect();
        showToast('Wallet disconnected');
      }
    });

    // Listen for network changes
    window.ethereum.on('chainChanged', async () => {
      await checkNetwork();
      updateWalletUI();
      if (walletState.onSepolia) {
        showToast('Switched to Sepolia');
      } else {
        showToast('Please switch to Sepolia testnet');
      }
    });
  }
});
