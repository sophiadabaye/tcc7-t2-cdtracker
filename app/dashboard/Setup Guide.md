  ## Frontend Developer Setup Guide

This document explains how to set up and run the frontend for the `tcc7-t2-cdtracker` project.

 **Prerequisites**
- Node.js installed. Use Node 18 or newer for compatibility with Next.js 16.
- npm installed (comes with Node.js).
- A modern browser for local testing.
- MetaMask or another injected Ethereum wallet if you want to test wallet connect and donations.

**Installation commands**

From the project root:

```bash
npm install
```
That installs all dependencies listed in `package.json`.

 **Environment variables required**

Create a `.env` file in the project root if one does not already exist.

A`.env`file stores configuration values and secrets that the application needs.

Important frontend environment variables:
- `NEXT_PUBLIC_DONATION_TRACKER_ADDRESS` – Optional contract address used by `components/DonationForm.tsx` and `lib/contract.ts` to store proof hashes on chain.
- `NEXT_PUBLIC_DONATION_ADDRESS` – Default charity address used in `components/DonationForm.tsx`.

Example `.env` entries:

```env
NEXT_PUBLIC_PROOF_ADDRESS=0x...
NEXT_PUBLIC_DONATION_ADDRESS=0x...
```

NEXT_PUBLIC_DONATION_ADDRESS = 0x1D99593e5679368F926275808A2834878806853a

NEXT_PUBLIC_SEPOLIA_RPC_URL=https://sepolia.infura.io/v3/431298920fa6464ca09d4a93d855b827

PRIVATE_KEY=b9a3685f10857d225c47743337c36c327d4502467bce74df5dc16596c852735a

NEXT_PUBLIC_DONATION_BLOCK=11359828

Note:
- `DATABASE_URL` exists in `.env` but is primarily used by backend/Prisma and not required for basic frontend development.

**How to run the project locally**

From the project root, start the development server:

```bash
npm run dev
```

The app will be available at:

```text
http://localhost:3000
```

**Additional configuration needed before development**

- If you want Ethereum wallet functionality, install MetaMask in your browser.
- If you want donation tracker on chain, set `DONATION TRACKER` to the deployed contract address.
- If you want a default charity address pre-filled in the donation form, set `DONATION TRACKER CONTRACT ADDRESS`.
- Confirm that `contracts/out/donationtracker.sol/donationtracker.json` exists if you are interacting with the proof contract.

**Frontend file areas to modify**

- `app/page.tsx`
- `app/dashboard/page.tsx`
- `components/Navbar.tsx`
- `components/ProtectedRoute.tsx`
- `components/WalletConnect.tsx`
- `components/DonationForm.tsx`
- `app/globals.css`
- `lib/web3.ts`
- `lib/contract.ts`

## Notes

- The app uses Next.js App Router under `app/`.
- `components/DonationForm.tsx` uses `process.env.NEXT_PUBLIC_DONATION_ADDRESS*` variables, so environment variables must be present before starting the dev server.
- API calls from the frontend go to local Next.js routes such as `/api/payments`.
- Use `npm run lint` to validate TypeScript and ESLint rules.



## SMART CONTRACT SETUP GUIDE

**PREREQUISITES**
Install the following
-Git
-Foundry("forge", "cast", "anvil")

verify your installation
git--version
forge--version
cast--version
anvil--version

**CLONE THE REPOSITORY**

Clone the repository and navigate to the smart contract directory:
`git clone tcc7-t2-cdtracker`

NOTE: This project is based on a foundry templates repository, so the required dependecies are aready inccluded.

**ENVIRONMENT VARIABLESE**
Create a ".env" file in the "contract" directory with the 
following variables:

```bash
PRIVATE_KEY=your_wallet_private_key
SEPOLIA_PRC_URL=your_alchemy_or_infura_url
OWNER_ADDRESS=admin_wallet_address
CAMPAIGN_GOAL_ETH=50
```
NOTE: Never commit your`.env`file or expose your private key. Ensure `.env` file is included in the .gitignore.

Build the project
.Compile the contracts:

```bash
  forge build 
   ```
.Run the tests :
```bash
  forge test -vvv
  ```

  *forge build complies the smart contract,check for syntax error*
*The -vvv flag gives detailed test output.*
The current implementation passes all 16 smart contract test.
 RUN THE TESTS:Runs all the smart contract tests

** DEPLOY TO SEPOLIA**
Deploy the contract using the deployment script:
```bash
forge script 
script/DeployDonationTracker.s.sol\
     --rpc-url $SEPOLIA_PRC_URL \
     --private-key $PRIVATE_KEY \
     --broadcast 
  ```

This command deploy the contract to the Sepolia Ethereum test network

. forge script- Runs the deployment script.
script/DeployDonationTracker.s.sol\: The solidity deployment script.
. --rpc-url $SEPOLIA_RPC_URL \:Uses the sepolia_RPC_URL stored in your `.env` file.
. --private-key $PRIVATE_KEY \:Uses the wallet's private key from the `.env` file to sign the deployment.
. --broadcast:Actually sends the transaction to the blockchain. Without this option,it only simulates the deployment.

**AFTER DEPLOYMENT**
The deployment script reads:
1. Owners address and campaign goal from the `.env`file.
2. Deploys the "DonationTracker" contract.
3. Outputs the deployed contract address to the console.

## NOTE
. This project targets the Sepolia Testnet.
. The contract owner and campaign goal are set during deployment and become immutable after deployment.
. All donations must be made through the "donate()" function. as direct ETH transfer to the contract are rejected.