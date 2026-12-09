// Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.

// You may assume that each input would have exactly one solution, and you may not use the same element twice.

// You can return the answer in any order.

 

// Example 1:

// Input: nums = [2,7,11,15], target = 9
// Output: [0,1]
// Explanation: Because nums[0] + nums[1] == 9, we return [0, 1].
// Example 2:

// Input: nums = [3,2,4], target = 6
// Output: [1,2]
// Example 3:

// Input: nums = [3,3], target = 6
// Output: [0,1]
 
var twoSum = function(nums, target) {
    let numsArray=nums.map((val,indx) => [val,indx])
    numsArray.sort((a,b)=>a[0]-b[0])

    let left=0
    let right= numsArray.length-1
    while(left<right){
        let sum=numsArray[left][0]+numsArray[right][0]
        if(sum === target){
            return [numsArray[left][1],numsArray[right][1]]
        }
        else if(sum < target){
            left++
        }
        else{
            right--
        }
    }
    return []

    
};

var twoSum = function(nums, target) {
let hashmap={}
for(let i=0; i<nums.length-1; i++){
    let existval=target-nums[i] //7
    if(hashmap.hasOwnProperty(existval)){
        return[hashmap[existval],i] //return [hashmap[2](0), 1];
    }
    hashmap[nums[i]]=i // hashmap[2] = 0
}
    
};

// | Approach    | Time           | Space | Works when     |
// | ----------- | -------------- | ----- | -------------- |
// | HashMap     | **O(n)**       | O(n)  | Array unsorted |
// | Two Pointer | **O(n log n)** | O(1)  | Array sorted   |
