//SPDX-License-Identifier: MIT
pragma solidity 0.8.33;

contract DonationTracker {
    uint256 public campaignGoal;
    uint256 public totalRaised;
    uint256 public donorCount;
    mapping(address => bool) public donors;
    mapping(address => uint256) public donationsByDonor;

    event DonationReceived(address indexed donor, uint256 amount, uint256 totalRaised, uint256 donorCount);

    constructor(uint256 _campaignGoal) {
        campaignGoal = _campaignGoal;
    }

    function donate() external payable {
        require(msg.value > 0, "Amount must be greater than zero");

        if (!donors[msg.sender]) {
            donors[msg.sender] = true;
            donorCount += 1;
        }

        totalRaised += msg.value;
        donationsByDonor[msg.sender] += msg.value;

        emit DonationReceived(msg.sender, msg.value, totalRaised, donorCount);
    }

    function getGoal() external view returns (uint256) {
        return campaignGoal;
    }

    function getDonorCount() external view returns (uint256) {
        return donorCount;
    }

    function getTotalRaised() external view returns (uint256) {
        return totalRaised;
    }
}
