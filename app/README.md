### Project Name

**Charity Donation Tracker**

### Project Description

**Charity Donation Tracker** is a decentralized application (DApp) that promotes transparency in charitable giving by recording transactions on the Ethereum Sepolia test network. Users can connect their wallets, donate Sepolia ETH, view the total amount raised, track the campaign’s progress and see the donation history. The application also allows the administrator to securely withdraw funds while maintaining transparency through on-chain records.

## Features
 1. User registration and login:This includes the user account, a secure login and password reset
 2. Donor profile management:This view users personal information,donation history and shows donation receipt
 3. Campaign management: it creates donation campaigns,sets fundraising goals,add campaign description and images
 4. Donation tracking: Record all donation, it tracks donation by donor,campaign or date,it also monitor fundraising process.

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
  .SEPOLIA_RPC_URL:The RPC endpoint for the Sepolia Ethereum test network(from Alchemy or Infura )
  .OWNER_ADDRESS:The wallet address that will act as the contract administrator
  .CAMPAING_GOAL_ETH: The crowdfunding goal, set to 50ETH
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
compile the contracts to check for errors:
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
In another terminal, interact with or deploythe contracts using `forge` or `cast`.



DEPLOYMENT
After configuring the `,env` file with your private key amd sepolia RPC URL, deploy contracts to the sepolia test network using the the project deployment script.

 ## Team Members
 Sophia Dabaye -- Project Manager
 Sophia Dabaye -- Blockchain Developer
 Adetola Oluwaseyifunmi Temitope -- Frontend Developer
 Adejumo Ibraheem Damilare -- Web3 Integration Developer
 Bibire Ibrahim Babatunde -- QA Engineer and Code Reviewer
 Coker Deborah -- Documentation Lead

 ## Repository link
  https://github.com/sophiadabaye/tcc7-t2-cdtracker.git