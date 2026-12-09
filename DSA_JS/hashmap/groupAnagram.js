// Given an array of strings strs, group the anagrams together. You can return the answer in any order.

 

// Example 1:

// Input: strs = ["eat","tea","tan","ate","nat","bat"]

// Output: [["bat"],["nat","tan"],["ate","eat","tea"]]

// Explanation:

// There is no string in strs that can be rearranged to form "bat".
// The strings "nat" and "tan" are anagrams as they can be rearranged to form each other.
// The strings "ate", "eat", and "tea" are anagrams as they can be rearranged to form each other.
// Example 2:

// Input: strs = [""]

// Output: [[""]]

// Example 3:

// Input: strs = ["a"]

// Output: [["a"]]

 var groupAnagrams = function(strs) {
    let map = {};

    for (let str of strs) {
        let key = str.split("").sort().join("");

        if (!map[key]) {
            map[key] = [];
        }
        map[key].push(str);
    }

    return Object.values(map);
};
//Time Complexity O(N * K log K)
//other wary Time: O(n * k)
var groupAnagrams = function(strs) {
     let map = {};

    for (let str of strs) {
        let count = new Array(26).fill(0);

        for (let ch of str) {
            count[ch.charCodeAt(0) - 97]++;
        }

        let key = count.join("#");

        if (!map[key]) {
            map[key] = [];
        }
        map[key].push(str);
    }

    return Object.values(map);
};
// Time Complexity
// O(N * K)

// Where

// N = number of strings
// K = length of string
// Space Complexity
// O(NK)