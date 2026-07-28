//SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import {Script, console} from "forge-std/Script.sol";
import {DonationTracker} from "../src/DonationTracker.sol";

contract DeployDonationTracker is Script {
    function run() external returns (DonationTracker) {
        address ownerAddress = vm.envAddress("OWNER_ADDRESS");
        uint256 goalEth = vm.envUint("CAMPAIGN_GOAL_ETH");
        uint256 goalWei = goalEth * 1 ether;

        vm.startBroadcast();
        DonationTracker tracker = new DonationTracker(ownerAddress, goalWei);
        vm.stopBroadcast();

        console.log("DonationTracker deployed at:", address(tracker));
        console.log("Owner:", ownerAddress);
        console.log("Goal (wei):", goalWei);

        return tracker;
    }
}