// Given two strings s and t of lengths m and n respectively, return the minimum window substring of s such that every character in t (including duplicates) is included in the window. If there is no such substring, return the empty string "".

// The testcases will be generated such that the answer is unique.

 

// Example 1:

// Input: s = "ADOBECODEBANC", t = "ABC"
// Output: "BANC"
// Explanation: The minimum window substring "BANC" includes 'A', 'B', and 'C' from string t.
// Example 2:

// Input: s = "a", t = "a"
// Output: "a"
// Explanation: The entire string s is the minimum window.
// Example 3:

// Input: s = "a", t = "aa"
// Output: ""
// Explanation: Both 'a's from t must be included in the window.
// Since the largest window of s only has one 'a', return empty string.
 
var minWindow = function(s, t) {
    let need={}
    for(let ch of t){
        need[ch]=(need[ch] || 0)+1
    }
    let window={}
    let have=0
    let needCount=Object.keys(need).length
    let left=0
    let minLen=Infinity
    let res=[-1,-1]

    for(let right =0; right<s.length; right++){
        let char=s[right]
        window[char]=(window[char] || 0)+1

        if(need[char] && need[char] === window[char]){
            have++
        }

        while(have === needCount){
            if(right-left+1 <minLen){
                minLen=right-left+1
                res=[left,right]
            }
            window[s[left]]--

            if(need[s[left]] && window[s[left]] <need[s[left]] ){
                have--
            }
            left++
        }


    }
     if(minLen === Infinity) return ""

    return s.slice(res[0], res[1]+1)

};

// Time Complexity
// O(n)

// Each character visited at most twice.

// Space Complexity
// O(1)

// Because alphabet size is constant