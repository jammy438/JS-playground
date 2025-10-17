// ==================================================
// DAY 1: ARRAYS AND STRINGS - JAVASCRIPT PRACTICE
// ==================================================

// PROBLEM 1: TWO SUM
// Given an array of integers and a target sum, return the indices
// of two numbers that add up to the target.
// Example:
//let nums = [2,7,11,15]
//let target = 9
//=> Output: [0,1]
// Time limit: Try to solve in 10-15 minutes



function twoSum(nums, target) {
    // Your solution here
    //psuedo code : for loop, adding all combinations of numbers and then seeing if equal to target. hash map
    //

    const seen = {}

    for (let i = 0; i < nums.length; i++) {
        const compliment = target - nums[i]

    if (compliment in seen) {
            return [seen[compliment], [i]]
        }

        seen[nums[i]] = i;
    
}
}

// Test cases for Problem 1
console.log("=== PROBLEM 1: TWO SUM ===");
console.log(twoSum([2, 7, 11, 15], 9)); // Expected: [0, 1]
console.log(twoSum([3, 2, 4], 6)); // Expected: [1, 2]
console.log(twoSum([3, 3], 6)); // Expected: [0, 1]

