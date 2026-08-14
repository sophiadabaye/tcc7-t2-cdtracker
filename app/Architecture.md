## PROJECT STRUCTURE
```text
charity-donation tracker /
|
|---- app/
|       |--- page.tsx
|       |--- favicon.ico
|       |--- layout.tsx
|       |--- globals.css
|
|
|----- components/
|        |---Navbar.tsx
|        |---WalletConnect.tsx
|        |---DonationForm.tsx
|
|
|----- lib/
|       |---web3.ts
|       |---contracts.ts
|
|
|----- contract/
|         |------.sol
|
|----- public
|----- package.json
|----- README.md
|----- next.config.js
````

**. app/**
This contains the main pages and styling of the frontend application.
*page.tsx – The main page users see when they open the DApp. It brings together the donation tracker interface.
*favicon.ico – The small icon displayed in the browser tab.
*layout.tsx – Defines the common layout of the application, such as the overall page structure and elements shared across pages.
*globals.css – Contains global CSS styling that applies throughout the application.


.**components/**
This contains reusable UI components.
*Navbar.tsx – Creates the navigation bar, such as the logo, links, and navigation options.
*WalletConnect.tsx – Handles connecting the user's cryptocurrency wallet, such as MetaMask, to the DApp.
*DonationForm.tsx – Provides the form where users enter donation information and initiate a donation.


**lib/**
This contains the application's supporting Web3/utility code.
* web3.ts – Handles Web3 functionality, such as connecting the frontend to the blockchain and interacting with the user's wallet.
* contracts.ts – Contains information needed to communicate with the smart contract, such as the contract address and ABI.


.**contract/**
This contains the Solidity smart contract.
.sol – The Solidity source code that defines the rules and functionality of the charity donation system. For example, it can handle receiving donations and recording donation information.


.**public/**
This contains static files used by the frontend.
Examples include:
*Images
*Logos
*Icons
These files can be displayed by the application without needing to be processed by the React/Next.js code.


.**package.json**
This contains information about the project and its dependencies.
It tells the project which packages/libraries are required and can also contain commands such as:
npm run dev
npm run build


.**README.md**
This is the project documentation. It explains things such as:
*What the project does
*Features
*Installation/setup
*How to run the project
*Project structure
*Usage instructions


.**next.config.js**
This is the Next.js configuration file. It allows developers to configure certain settings for the Next.js application.