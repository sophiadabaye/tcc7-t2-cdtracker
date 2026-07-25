//SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/**
* @title DonationTracker
* @notice Tracks donations for a single charity campaign on Sepolia.
*/
contract DonationTracker {
    address public immutable owner;
    uint256 public immutable campaignGoal;
    uint256 public totalRaised;

    struct Donation {
        address donor;
        uint256 amount;
        uint256 timestamp;
    }

    Donation[] private donations;
    event DonationReceived(address indexed donor, uint256 amount, uint256 timestamp);
    event Withdrawal(address indexed to, uint256 amount, uint256 timestamp);

    error NotOwner();
    error ZeroDonation();
    error InsufficientBalance();
    error TransferFailed();

    modifier onlyOwner() {
        if (msg.sender != owner) revert NotOwner();
        _;
    }

    constructor(address _owner, uint256 _campaignGoal) {
        require(_owner != address(0), "owner cannot be zero address");
        owner = _owner;
        campaignGoal = _campaignGoal;
    }

    function donate() external payable {
        if (msg.value == 0) revert ZeroDonation();

        totalRaised += msg.value;
        donations.push(Donation({
            donor: msg.sender,
            amount: msg.value,
            timestamp: block.timestamp
        }));

        emit DonationReceived(msg.sender, msg.value, block.timestamp);
    }

    function withdraw(uint256 amount) external onlyOwner {
        if (amount > address(this).balance) revert InsufficientBalance();

        (bool success, ) = payable(owner).call{value: amount}("");
        if (!success) revert TransferFailed();

        emit Withdrawal(owner, amount, block.timestamp);
    }

    function getTotalRaised() external view returns (uint256) {
        return totalRaised;
    }

    function getDonationCount() external view returns (uint256) {
        return donations.length;
    }

    function getDonation(uint256 index) external view returns (address donor, uint256 amount, uint256 timestamp) {
        Donation storage d = donations[index];
        return (d.donor, d.amount, d.timestamp);
    }

    function getDonationHistory() external view returns (Donation[] memory) {
        return donations;
    }

    function getBalance() external view returns (uint256) {
        return address(this).balance;
    }

    receive() external payable {
        revert("use donate() to contribute");
    }
}