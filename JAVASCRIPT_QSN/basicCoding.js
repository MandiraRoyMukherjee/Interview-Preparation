// Remove duplicates from an array
// Find duplicate elements
// Count frequency of elements
// Find duplicate characters
// Find character frequency
// Find first non-repeating character
// Remove duplicate characters
// Find the longest word in a sentence
// Find the first repeating character


// 1.Remove duplicates from an array
 const map = new Map();
    const result = [];

for(let i =0; i<arr.length; i++){
  if(!map.has(arr[i])){
    map.set(arr[i],true)
    result.push(arr[i])
  }
}
console.log(result)


// 2.Find duplicate elements
let arr = [1, 2, 3, 2, 4, 1, 5];
let hashmap = {};

for (let item of arr) {
    if (hashmap[item]) {
        console.log("Duplicate:", item);
    } else {
        hashmap[item] = 1;
    }
}

//3. Find duplicate characters

let str = "programming";
let hashmap = {};

for (let char of str) {
    if (hashmap[char]) {
        hashmap[char]++;
    } else {
        hashmap[char] = 1;
    }
}

// step 1: Find duplicate characters
for (let char in hashmap) {
    if (hashmap[char] > 1) {
        console.log(char);
    }
}


// 4.Find character frequency
let str = "programming";
let hashmap = {};

for (let char of str) {
    if (hashmap[char]) {
        hashmap[char]++;
    } else {
        hashmap[char] = 1;
    }
}

console.log(hashmap);
let str = "programming";
let hashmap = {};

// 5 Count character frequency
for (let char of str) {
    if (hashmap[char]) {
        hashmap[char]++;
    } else {
        hashmap[char] = 1;
    }
}

// Step 2: Find first non-repeating character
for (let char of str) {
    if (hashmap[char] === 1) {
        console.log(char);
        break;
    }
}
 //6. Remove duplicate characters
let str = "programming";
let hashmap = {};
let result = "";

for (let char of str) {
    if (!hashmap[char]) {
        hashmap[char] = 1;
        result += char;
    }
}

console.log(result);

// 7 Find  1st duplicate characters
let str = "programming";
let hashmap = {};

for (let char of str) {
    if (hashmap[char]) {
        hashmap[char]++;
    } else {
        hashmap[char] = 1;
    }
}


for (let char in hashmap) {
    if (hashmap[char] > 1) {
        console.log(char);
      break;
    }
}
// Find the longest word in a sentence
let str = "I am learning JavaScript programming";

let words = str.split(" ");
let longest = "";

for (let word of words) {
    if (word.length > longest.length) {
        longest = word;
    }
}

console.log(longest);