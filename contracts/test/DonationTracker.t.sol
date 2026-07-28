//SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import {Test} from "forge-std/Test.sol";
import {DonationTracker} from "../src/DonationTracker.sol";

contract DonationTrackerTest is Test {
    DonationTracker public tracker;

    address owner = makeAddr("owner");
    address donor1 = makeAddr("donor1");

    uint256 constant GOAL = 50 ether;

    function setUp() public {
        tracker = new DonationTracker(owner, GOAL);
        vm.deal(donor1, 10 ether);
    }

    function test_ConstructorSetsOwnerAndGoal() public view {
        assertEq(tracker.owner(), owner);
        assertEq(tracker.campaignGoal(), GOAL);
    }

    function test_ConstructorRevertsOnZeroOwner() public {
        vm.expectRevert("owner cannot be zero address");
        new DonationTracker(address(0), GOAL);
    }

    function test_DonateRecordsDonation() public {
        vm.prank(donor1);
        tracker.donate{value: 1 ether}();

        assertEq(tracker.getTotalRaised(), 1 ether);
        assertEq(tracker.getDonationCount(), 1);

        (address donor, uint256 amount, ) = tracker.getDonation(0);
        assertEq(donor, donor1);
        assertEq(amount, 1 ether);
    }

    function test_DonateMultipleDonorsAccumulate() public {
        address donor2 = makeAddr("donor2");
        vm.deal(donor2, 10 ether);

        vm.prank(donor1);
        tracker.donate{value: 1 ether}();

        vm.prank(donor2);
        tracker.donate{value: 2 ether}();

        assertEq(tracker.getTotalRaised(), 3 ether);
        assertEq(tracker.getDonationCount(), 2);
    }

    function test_OwnerCanWithdraw() public {
        vm.prank(donor1);
        tracker.donate{value: 5 ether}();

        uint256 ownerBalBefore = owner.balance;

        vm.prank(owner);
        tracker.withdraw(2 ether);

        assertEq(owner.balance, ownerBalBefore + 2 ether);
        assertEq(tracker.getBalance(), 3 ether);
    }

    function test_NonOwnerCannotWithdraw() public {
        vm.prank(donor1);
        tracker.donate{value: 5 ether}();

        vm.prank(donor1);
        vm.expectRevert(DonationTracker.NotOwner.selector);
        tracker.withdraw(1 ether);
    }

    function test_WithdrawRevertsIfExceedsBalance() public {
        vm.prank(donor1);
        tracker.donate{value: 1 ether}();

        vm.prank(owner);
        vm.expectRevert(DonationTracker.InsufficientBalance.selector);
        tracker.withdraw(2 ether);
    }

    function test_GetDonationHistoryReturnsAll() public {
        address donor2 = makeAddr("donor2");
        vm.deal(donor2, 10 ether);

        vm.prank(donor1);
        tracker.donate{value: 1 ether}();

        vm.prank(donor2);
        tracker.donate{value: 2 ether}();

        DonationTracker.Donation[] memory history = tracker.getDonationHistory();

        assertEq(history.length, 2);
        assertEq(history[0].donor, donor1);
        assertEq(history[1].donor, donor2);
    }

    function test_GetDonationRevertsOutOfBounds() public {
        vm.expectRevert();
        tracker.getDonation(0);
    }

    function test_PlainTransferReverts() public {
        vm.prank(donor1);
        (bool success, ) = address(tracker).call{value: 1 ether}("");
        assertFalse(success);
    }

    function testFuzz_DonateAnyPositiveAmount(uint96 amount) public {
        vm.assume(amount > 0);
        vm.deal(donor1, amount);

        vm.prank(donor1);
        tracker.donate{value: amount}();

        assertEq(tracker.getTotalRaised(), amount);
    }

    function test_IsGoalReachedFalseBeforeGoal() public {
        vm.prank(donor1);
        tracker.donate{value: 10 ether}();

        assertFalse(tracker.isGoalReached());
    }

    function test_IsGoalReachedTrueAtOrAboveGoal() public {
        vm.deal(donor1, 60 ether);
        vm.prank(donor1);
        tracker.donate{value: 50 ether}();

        assertTrue(tracker.isGoalReached());
    }

    function test_RemainingAmountCalculatesCorrectly() public {
        vm.prank(donor1);
        tracker.donate{value: 10 ether}();

        assertEq(tracker.remainingAmount(), 40 ether);
    }

    function test_RemainingAmountZeroWhenExceeded() public {
        vm.deal(donor1, 60 ether);
        vm.prank(donor1);
        tracker.donate{value: 60 ether}();

        assertEq(tracker.remainingAmount(), 0);
    }

    function test_DonateRevertsOnZeroValue() public {
        vm.prank(donor1);
        vm.expectRevert(DonationTracker.ZeroDonation.selector);
        tracker.donate{value: 0}();
    }
}