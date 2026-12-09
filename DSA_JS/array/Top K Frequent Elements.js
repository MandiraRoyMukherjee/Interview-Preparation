// Given an integer array nums and an integer k, return the k most frequent elements. You may return the answer in any order.

 

// Example 1:

// Input: nums = [1,1,1,2,2,3], k = 2

// Output: [1,2]

// Example 2:

// Input: nums = [1], k = 1

// Output: [1]

// Example 3:

// Input: nums = [1,2,1,2,1,2,3,1,3,2], k = 2

// Output: [1,2]

 var topKFrequent = function(nums, k) {
    
    let hashmap={}
    let count=0
    let arr=[]

    for(let i=0; i<nums.length; i++){
        if(hashmap[nums[i]]){
            hashmap[nums[i]]++

        }
        else{
            hashmap[nums[i]]=1
        }
    }

    let sorted= Object.entries(hashmap).sort((a,b)=>b[1]-a[1])
    return sorted.slice(0,k).map((item)=>Number(item[0]))


};

// Time Complexity: O(N LOG N)