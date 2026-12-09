// Longest Substring Without Repeating Characters
// Input: s = “geeksforgeeks”
// output: eksforg”
//brute force

var lengthOfLongestSubstring = function(s) {
    let maxlen = 0;
let maxSubstring = ""; 
let n = s.length;

for (let i = 0; i < n; i++) {
  let hash = {}; 
  let currentSubstring = ""; 

  for (let j = i; j < n; j++) {
    if (hash[s[j]]) {
      break; 
    }
    hash[s[j]] = true;
    currentSubstring += s[j]; 
    if (currentSubstring.length > maxlen) {
      maxlen = currentSubstring.length;
      maxSubstring = currentSubstring; 
    }
  }
}

return maxlen
    
};

// optimal 

let s = "geeksforgeeks";
let maxlen = 0;
let len=0
let maxSubstring = ""; 
let n = s.length;
  let hash = {}; 
  let currentSubstring = ""; 
let r=0, l=0;

while(r<n){
    if(hash[s[r]] !== undefined && hash[s[r]] >=l){
        
            l= hash[s[r]]+1
        
    }
    len=r-l+1
    maxlen=Math.max(len,maxlen)
    hash[s[r]]=r
    r++
}
console.log(maxlen)

// Time Complexity
// O(n)

// Each character processed once.

// Space Complexity
// O(min(n, charset))

var lengthOfLongestSubstring = function(s) {
   let left = 0;
let map = {};
let maxLength = 0;

for (let right = 0; right < s.length; right++) {
    map[s[right]] = (map[s[right]] || 0) + 1;

 
    while (map[s[right]] > 1) {
        map[s[left]]--;
        left++;
    }

    maxLength = Math.max(maxLength, right - left + 1);
}
return maxLength


    
};  