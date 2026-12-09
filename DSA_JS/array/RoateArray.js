// Given an integer array nums, rotate the array to the right by k steps, where k is non-negative.

 

// Example 1:

// Input: nums = [1,2,3,4,5,6,7], k = 3
// Output: [5,6,7,1,2,3,4]
// Explanation:
// rotate 1 steps to the right: [7,1,2,3,4,5,6]
// rotate 2 steps to the right: [6,7,1,2,3,4,5]
// rotate 3 steps to the right: [5,6,7,1,2,3,4]
// Example 2:

// Input: nums = [-1,-100,3,99], k = 2
// Output: [3,99,-1,-100]
// Explanation: 
// rotate 1 steps to the right: [99,-1,-100,3]
// rotate 2 steps to the right: [3,99,-1,-100]

var rotate = function(nums, k) {
  const n = nums.length;
  k = k % n; // Handle cases where k > n

  // Helper function to reverse part of the array
  function reverse(start, end) {
    while (start < end) {
      [nums[start], nums[end]] = [nums[end], nums[start]];
      start++;
      end--;
    }
  }

  // Step 1: Reverse the first n - k elements
  reverse(0, n - k - 1);

//   // Step 2: Reverse the last k elements
  reverse(n - k, n - 1);

//   // Step 3: Reverse the entire array
  reverse(0, n - 1);

  return nums;
    
};

// time complexity 0(n)
//space complexity O(1)

//brute force

var rotate = function(nums, k) {
 let n = nums.length;
    k = k % n;

    for(let i=0; i<k; i++){
        let last =nums[n-1]
        for(let j =n-1; j>0; j--){
            nums[j]=nums[j-1]
        }
        nums[0]=last
    }
};