// You are given an integer array nums and an integer k. Find the maximum subarray sum of all the subarrays of nums that meet the following conditions:

// The length of the subarray is k, and
// All the elements of the subarray are distinct.
// Return the maximum subarray sum of all the subarrays that meet the conditions. If no subarray meets the conditions, return 0.

// A subarray is a contiguous non-empty sequence of elements within an array.

 

// Example 1:

// Input: nums = [1,5,4,2,9,9,9], k = 3
// Output: 15
// Explanation: The subarrays of nums with length 3 are:
// - [1,5,4] which meets the requirements and has a sum of 10.
// - [5,4,2] which meets the requirements and has a sum of 11.
// - [4,2,9] which meets the requirements and has a sum of 15.
// - [2,9,9] which does not meet the requirements because the element 9 is repeated.
// - [9,9,9] which does not meet the requirements because the element 9 is repeated.
// We return 15 because it is the maximum subarray sum of all the subarrays that meet the conditions
// Example 2:

// Input: nums = [4,4,4], k = 3
// Output: 0
// Explanation: The subarrays of nums with length 3 are:
// - [4,4,4] which does not meet the requirements because the element 4 is repeated.
// We return 0 because no subarrays meet the conditions.
 
var maximumSubarraySum = function(nums, k) {
     let left = 0;
  let windowSum = 0;
  let maxSum = 0;
  let freq = {};
  let duplicateCount = 0;

  for (let right = 0; right < nums.length; right++) {
    
    // Add right element
    windowSum += nums[right];
    freq[nums[right]] = (freq[nums[right]] || 0) + 1;

    if (freq[nums[right]] === 2) {
      duplicateCount++;
    }

    // Shrink if window too big
    if (right - left + 1 > k) {
      windowSum -= nums[left];

      if (freq[nums[left]] === 2) {
        duplicateCount--;
      }

      freq[nums[left]]--;
      left++;
    }

    // Valid window
    if (right - left + 1 === k && duplicateCount === 0) {
      maxSum = Math.max(maxSum, windowSum);
    }
  }

  return maxSum;
    
};

// Time complexity

// O(n)

// Space complexity

// O(k)