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
    
    /// @notice Donate ETH to the campaign. Any amount greater than zero is accepted.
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
    
    /// @notice Withdraw funds from the contract. Only callable by the owner.
    /// @param amount Amount in wei to withdraw. Must not exceed the contract's balance.
    function withdraw(uint256 amount) external onlyOwner {
        if (amount > address(this).balance) revert InsufficientBalance();

        (bool success, ) = payable(owner).call{value: amount}("");
        if (!success) revert TransferFailed();

        emit Withdrawal(owner, amount, block.timestamp);
    }
    
    /// @notice Returns the total amount ever raised, in wei.
    function getTotalRaised() external view returns (uint256) {
        return totalRaised;
    }
    
    /// @notice Returns the number of individual donations made.
    function getDonationCount() external view returns (uint256) {
        return donations.length;
    }
    
    /// @notice Returns a single donation record by index.
    /// @param index Index into the donation history, starting at 0.
    function getDonation(uint256 index) external view returns (address donor, uint256 amount, uint256 timestamp) {
        Donation storage d = donations[index];
        return (d.donor, d.amount, d.timestamp);
    }
    
    /// @notice Returns the full donation history.
    function getDonationHistory() external view returns (Donation[] memory) {
        return donations;
    }
    
    /// @notice Returns the contract's current ETH balance.
    function getBalance() external view returns (uint256) {
        return address(this).balance;
    }

    /// @notice Returns whether the campaign has reached its goal.
    function isGoalReached() external view returns (bool) {
        return totalRaised >= campaignGoal;
    }

    /// @notice Returns how much more is needed to reach the goal. Returns 0 if the goal has already been reached or exceeded.
    function remainingAmount() external view returns (uint256) {
        if (totalRaised >= campaignGoal) {
            return 0;
        }
        return campaignGoal - totalRaised;
    }

    receive() external payable {
        revert("use donate() to contribute");
    }
}