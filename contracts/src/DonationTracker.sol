//SPDX-License-Identifier: MIT
pragma solidity 0.8.33;

contract DonationTracker {
    error NotOwner();
    error InsufficientBalance();
    error ZeroDonation();

    address public owner;
    uint256 public campaignGoal;
    uint256 public totalRaised;
    uint256 public donorCount;

    mapping(address => bool) public donors;
    mapping(address => uint256) public donationsByDonor;

    struct Donation {
        address donor;
        uint256 amount;
        uint256 timestamp;
    }

    Donation[] private donations;

    event DonationReceived(address indexed donor, uint256 amount, uint256 totalRaised, uint256 donorCount);
    event Withdrawn(address indexed owner, uint256 amount, uint256 remainingBalance);

    constructor(address _owner, uint256 _campaignGoal) {
        require(_owner != address(0), "owner cannot be zero address");
        owner = _owner;
        campaignGoal = _campaignGoal;
    }

    function donate() external payable {
        if (msg.value == 0) revert ZeroDonation();

        if (!donors[msg.sender]) {
            donors[msg.sender] = true;
            donorCount += 1;
        }

        totalRaised += msg.value;
        donationsByDonor[msg.sender] += msg.value;
        donations.push(Donation({donor: msg.sender, amount: msg.value, timestamp: block.timestamp}));

        emit DonationReceived(msg.sender, msg.value, totalRaised, donorCount);
    }

    function withdraw(uint256 amount) external {
        if (msg.sender != owner) revert NotOwner();
        if (amount > address(this).balance) revert InsufficientBalance();

        payable(owner).transfer(amount);
        emit Withdrawn(owner, amount, address(this).balance);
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

    function getBalance() external view returns (uint256) {
        return address(this).balance;
    }

    function getDonationCount() external view returns (uint256) {
        return donations.length;
    }

    function getDonation(uint256 index) external view returns (address donor, uint256 amount, uint256 timestamp) {
        Donation storage donation = donations[index];
        return (donation.donor, donation.amount, donation.timestamp);
    }

    function getDonationHistory() external view returns (Donation[] memory) {
        return donations;
    }

    function isGoalReached() external view returns (bool) {
        return totalRaised >= campaignGoal;
    }

    function remainingAmount() external view returns (uint256) {
        if (totalRaised >= campaignGoal) {
            return 0;
        }
        return campaignGoal - totalRaised;
    }
}
