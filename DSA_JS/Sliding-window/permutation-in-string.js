// You are given a string s and an integer k. You can choose any character of the string and change it to any other uppercase English character. You can perform this operation at most k times.

// Return the length of the longest substring containing the same letter you can get after performing the above operations.

 

// Example 1:

// Input: s = "ABAB", k = 2
// Output: 4
// Explanation: Replace the two 'A's with two 'B's or vice versa.
// Example 2:

// Input: s = "AABABBA", k = 1
// Output: 4
// Explanation: Replace the one 'A' in the middle with 'B' and form "AABBBBA".
// The substring "BBBB" has the longest repeating letters, which is 4.
// There may exists other ways to achieve this answer too.


var checkInclusion = function(s1, s2) {
let count1=new Array(26).fill(0)
let count2= new Array(26).fill(0)
    if(s1.length> s2.length){
        return false
    }
    for(let ch of s1){
        count1[ch.charCodeAt(0) -97]++
    }
    let k=s1.length

    for(let i=0; i< s2.length; i++){
        count2[s2.charCodeAt(i) -97]++

        if( i>=k){
              count2[s2.charCodeAt(i-k) -97]--
        }

        if(JSON.stringify(count1) === JSON.stringify(count2)){
          return true
        }
    }

    return false
    
};



// Time Complexity
// O(n)

// We scan s2 once.

// Space Complexity
// O(1)