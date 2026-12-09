// Given a string s, find the length of the longest substring without duplicate characters.

 

// Example 1:

// Input: s = "abcabcbb"
// Output: 3
// Explanation: The answer is "abc", with the length of 3. Note that "bca" and "cab" are also correct answers.
// Example 2:

// Input: s = "bbbbb"
// Output: 1
// Explanation: The answer is "b", with the length of 1.
// Example 3:

// Input: s = "pwwkew"
// Output: 3
// Explanation: The answer is "wke", with the length of 3.
// Notice that the answer must be a substring, "pwke" is a subsequence and not a substring.
 

// Constraints:

// 0 <= s.length <= 105
// s consists of English letters, digits, symbols and spaces.

// time complexity: The time complexity is O(n), because both the right and left pointers move only forward, and each character is added and removed from the sliding window at most once. The space complexity is O(n) because we store character frequencies in the hashmap.

//brute-force

var lengthOfLongestSubstring = function(s) {

    let left = 0;
    let map = {};
    let maxlen = 0;

    for (let right = 0; right < s.length; right++) {

        map[s[right]] = (map[s[right]] || 0) + 1;

        while (map[s[right]] > 1) {
            map[s[left]]--;
            left++;
        }

        maxlen = Math.max(maxlen, right - left + 1);
    }

    return maxlen;
};
//another way
var lengthOfLongestSubstring = function(s) {

    var containsDuplicate = function(word) {
      let set =new Set ()
      for(let ch of word){
        if(set.has(ch)){
            return true

        }
        set.add(ch)
      }
      return false
    };

    let left = 0, arr, maxlen = 0;

    for (let right = 0; right < s.length; right++) {

        arr = s.slice(left, right + 1);

        while (left <= right && containsDuplicate(arr)) {

            left++;

            arr = s.slice(left, right + 1);
        }

        maxlen = Math.max(maxlen, right - left + 1);
    }

    return maxlen;
};