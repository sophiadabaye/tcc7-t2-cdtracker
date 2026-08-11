### Project Name

**IMPACT LEDGER**

### Project Description

**IMPACT LEDGER** is a decentralized application (DApp) that promotes transparency in charitable giving by recording transactions on the Ethereum Sepolia test network. Users can connect their wallets, donate Sepolia ETH, view the total amount raised, track the campaign’s progress,  and see the donation history. Every donation is permanently recorded on the blockchain, allowing donors to verify contribution. The application also allows the administrator to securely withdraw funds while maintaining transparency through on-chain records.
The mission of Impact Ledger is to empower donors and organizations with a platform where every donation is visible, verifiable, and accountable. It is built with Web3

It works by:
* Connect your wallet securely.
* Confirm your donation through MetaMask.
* Every transaction is permanently recorded on the blockchain.
* Track campaign progress and donation activity in real time.

**PURPOSE**: To ensure tranparent donation and donation tracking

## Features
 1. User registration and login:This includes the user account, a secure login and password reset
 2. Donor profile management:This view users personal information,donation history and shows donation receipt
 3. Campaign management: it creates donation campaigns,sets fundraising goals,add campaign description and images
 4. Donation tracking: Record all donation, it tracks donation by donor,campaign or date,it also monitor fundraising process.

## KEY FEATURES
 - Connect wallet
 - Donate Sepolia ETH
 - Campaign goal and progress
 - Total amount raised
 - Donation history
 - Admin withdrawal
 - On-chain transaction tracking

**Smart Contract**
   
 - Contract name: "DonationTracker.sol"
 - Contract address: 0x928995c900e35cb8DE4a68a06d9a4c1E9CbcF187
 - Network: Sepolia
 - Main functions
 - Owner-only withdrawal
 - Brief security/access-control details

**Live Demo**
   
- Vercel deployment link: 
```text
https:/tcc7-t2-cdtracker-fjx1qmsmq-sophiaibinabo26-2456s-projects.vercel.app
```
- Sepolia Etherscan contract link:

**Testing**
 - Foundry testing
 - 16 tests passing
 - Unit, edge-case and fuzz testing

## Project Status 
.The DApp (Impact Ledger) is currently deployed and functional on the sepolia testnet.
.The impact ledger is an active project that can be further improved and expanded for broader use cases.

 ## installation
Software needed for the smart contract
.Foundry(forge, cast, anvil):the toolkit for developing,testing,and deploying solidity smart contracts
.Git:for cloning and managing the projects source code

**AFTER CLONING THE REPOSITORY**
.Navigate into the contract folder

```bash
  cd contracts
  ```
.Install the project dependencies
```bash
  forge install
```
.Complie the smart contracts
```bash
  forge build
  ```

**ENVIRONMENT VARIABLES**
create a file named .env inside the contracts folder.
*Add the following*
```bash
PRIVATE_KEY=your_wallet_private_key
SEPOLIA_PRC_URL=your_alchemy_or_infura_url
OWNER_ADDRESS=admin_wallet_address
CAMPAIGN_GOAL_ETH=50
```

What each variable does:
  .PRIVATE_KEY:The private key of the wallet used to deploy the contract.
  .ALCHEMY_RPC_URL:The RPC endpoint for the Sepolia Ethereum test network(from Alchemy or Infura )
  .OWNER_ADDRESS:The wallet address that will act as the contract administrator
  .CAMPAIGN_GOAL_ETH: The crowdfunding goal, set to 50ETH
  *IMPORTANT:*Never commit the `.env`file to github because it contains sensitive information

**RUNNING LOCALLY THE PROJECT**
.Complie the contracts:

```bash
  forge build 
   ```
.Run the tests :
```bash
  forge test -vvv
  ```

*The -vvv flag gives detailed test output. According to the setup,you should see 16 passing tests if everything is configured correctly**

 ## USAGE
COMPLIE THE SMART CONTRACRS 
complie the contracts to check for errors:
```bash
   forge build
```

RUN THE TEST SUITE
Run all smart contract tests:
```bash
   forge test -vvv
```
Expected results: all 16 tests should pass.

LOCAL DEVELOPMENT
You can use Anvil to start a local Ethereum blockchain:
```bash
anvil
```
In another terminal, interact with or deploy the contracts using `forge` or `cast`.

## Contract Address:0x928995c900e35cb8DE4a68a06d9a4c1E9CbcF187
## Deloyment transaction hash:0x3e4099c8a402a3c85de414bc7c1a49ffa15e869abb5d7083e008d8ef50295e5e

DEPLOYMENT
After configuring the `.env` file with your private key amd sepolia RPC URL, deploy contracts to the sepolia test network using the the project deployment script.

 ## Team Members
 Sophia Dabaye -- Project Manager
 Sophia Dabaye -- Blockchain Developer
 Adetola Oluwaseyifunmi Temitope -- Frontend Developer
 Adejumo Ibraheem Damilare -- Web3 Integration Developer
 Bibire Ibrahim Babatunde -- QA Engineer and Code Reviewer
 Coker Deborah -- Documentation Lead

 ## Repository link
  https://github.com/sophiadabaye/tcc7-t2-cdtracker.git


