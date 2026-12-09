// Given an integer array nums, return all the triplets [nums[i], nums[j], nums[k]] such that i != j, i != k, and j != k, and nums[i] + nums[j] + nums[k] == 0.

// Notice that the solution set must not contain duplicate triplets.

 

// Example 1:

// Input: nums = [-1,0,1,2,-1,-4]
// Output: [[-1,-1,2],[-1,0,1]]
// Explanation: 
// nums[0] + nums[1] + nums[2] = (-1) + 0 + 1 = 0.
// nums[1] + nums[2] + nums[4] = 0 + 1 + (-1) = 0.
// nums[0] + nums[3] + nums[4] = (-1) + 2 + (-1) = 0.
// The distinct triplets are [-1,0,1] and [-1,-1,2].
// Notice that the order of the output and the order of the triplets does not matter.
// Example 2:

// Input: nums = [0,1,1]
// Output: []
// Explanation: The only possible triplet does not sum up to 0.
// Example 3:

// Input: nums = [0,0,0]
// Output: [[0,0,0]]
// Explanation: The only possible triplet sums up to 0.
 
// brute force -> tc->O(N3)

/**
 * @param {number[]} nums
 * @return {number[][]}
 */
var threeSum = function(nums) {

    const result=[]

    for(let i=0;i<nums.length-1;i++){
          for(let j=i+1;i<nums.length-1;j++){
              for(let k=j+1;i<nums.length-1;k++){

                if(nums[i]+nums[j]+nums[k] === 0){
                    const triplate=[nums[i],nums[j],nums[k]].sort((a,b)=>a-b)

                    const exist=result.some(
                        item =>
                        item[0] === triplate[0] &&
                        item[1] === triplate[1] &&
                        item[2] === triplate[2] 
                    );

                if (!exist) {
                result.push(triplate);
                }



                }

              }

          }

    }
    return result

    
};

// optimized solution -> tc -> O(n2)

