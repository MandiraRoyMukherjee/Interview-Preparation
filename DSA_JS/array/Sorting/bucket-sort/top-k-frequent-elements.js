// 

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number[]}
 */
var topKFrequent = function(nums, k) {
    let freq={}
    for(const num of nums){
        freq[num]= (freq[num] || 0) +1
        // if(!freq[num]){
        //     freq[num]=1
        // }
        // else{
        //     freq[num]=freq[num]+1
        // }
    }
    console.log(freq)

    let buckets=  Array.from({length:nums.length+1},
    ()=>[] )
    
     for (const [num, count] of Object.entries(freq)) {
        buckets[count].push(Number(num));
    }
    console.log(buckets)

    let result=[]
    for(let i=buckets.length-1;i=>0;i--){
        for(const num of buckets[i]){
            result.push(num)
            if(result.length==k){
                return result
            }
        }


    }
};

// time complexity: O(n)

//brute force

function topKFrequent(nums, k) {
    const freq = new Map();

    // Count frequency
    for (const num of nums) {
        freq.set(num, (freq.get(num) || 0) + 1);
    }

    // Convert to array and sort by frequency
    const arr = [...freq.entries()];
    arr.sort((a, b) => b[1] - a[1]);

    // Return top k elements
    return arr.slice(0, k).map(item => item[0]);
}

// Complexity

// Let n = nums.length.

// Frequency counting
// for (const num of nums)

// takes:

// O(n)

// Sorting

// Suppose there are m unique numbers.

// Sorting takes:

// O(m log m)

// Since m ≤ n:

// Overall: O(n log n)

// Space:

// O(n)