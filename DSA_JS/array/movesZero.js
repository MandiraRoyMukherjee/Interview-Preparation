// Given an integer array nums, move all 0's to the end of it while maintaining the relative order of the non-zero elements.

// Note that you must do this in-place without making a copy of the array.

 

// Example 1:

// Input: nums = [0,1,0,3,12]
// Output: [1,3,12,0,0]
// Example 2:

// Input: nums = [0]
// Output: [0]
 

var moveZeroes = function(nums) {
    let nonzero=[]
    for(let i=0; i<nums.length;i++  ){
        if(nums[i]!=0){
            nonzero.push(nums[i])
        }

    }
    // console.log(nonzero)
    for(let i=0; i<nonzero.length ; i++){
        nums[i]=nonzero[i]
    }


    for(let i= nonzero.length; i<nums.length ; i++){
        nums[i]=0
    }
    return nums
};

var moveZeroes = function(nums) {
    let j=0
    for(i=0;i<nums.length;i++){
        if(nums[i]!==0){
            [nums[i],nums[j]]=[nums[j],nums[i]]
            j++
        }
    }    
};