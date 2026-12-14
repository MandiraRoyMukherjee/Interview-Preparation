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

const products = [
  { id: 1, name: "Laptop", category: "Electronics" },
  { id: 2, name: "Mobile", category: "Electronics" },
  { id: 1, name: "Laptop", category: "Electronics" },
  { id: 3, name: "Keyboard", category: "Accessories" },
  { id: 2, name: "Mobile", category: "Electronics" }
];



// Find duplicate products based on product ID. Write a JavaScript function to identify duplicate products in this
// array:
// const products = [ { id: 1, name: "Laptop", category: "Electronics" }, { id: 2, name: "Mobile", category:
// "Electronics" }, { id: 1, name: "Laptop", category: "Electronics" }, { id: 3, name: "Keyboard", category:
// "Accessories" }, { id: 2, name: "Mobile", category: "Electronics" } ];
// Expected output:
// [ { id: 1, name: "Laptop", category: "Electronics" }, { id: 1, name: "Laptop", category: "Electronics" }, {
// id: 2, name: "Mobile", category: "Electronics" }, { id: 2, name: "Mobile", category: "Electronics" } ]
function findDuplicates(products) {
  const count = new Map();

  // Step 1: Count occurrences of each ID
  for (let product of products) {
    count.set(product.id, (count.get(product.id) || 0) + 1);
  }

  // Step 2: Return products whose ID occurs more than once
  return products.filter(product => count.get(product.id) > 1);
}

console.log(findDuplicates(products));

//each letter capital in a string

let name = "MANDIRA ROY";

function capitalizeFirst(name) {
  return name
    .toLowerCase()
    .split(" ")
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

console.log(capitalizeFirst(name));


// inputStr = "abcdaaecce"
// let outputStr = "a3b1c3d1e2"

let inputStr="abcdaaecce"

inputStr=inputStr.split('')



let hashmap={}

for(let i=0;i< inputStr.length;i++){
  if(!hashmap[inputStr[i]]){
    hashmap[inputStr[i]]=1
  }
  else{
    hashmap[inputStr[i]]=hashmap[inputStr[i]]+1
  }
}


let outputStr = "";

for (let char in hashmap) {
    outputStr = char + hashmap[char];
}
console.log(outputStr);

let input = { a: 
             { 
             b: 1, 
             c: 
             {
               d: 2
             }
            },
          e: 3 }
// output = { "a.b": 1, "a.c.d": 2, "e": 3 }

console.log(Object.keys(input))
console.log(Object.values(input))


function flatten(obj,prefix=""){

  let result={}

  let keys=Object.keys(obj)
  let values=Object.values(obj)

  for(let i=0;i<keys.length;i++ ){
    let key=prefix ? prefix + "."+keys[i] : keys[i]

    if(typeof(values[i]) === "object" && values[i] !=null){
      Object.assign(result, flatten(values[i],key))
    }
    else{
      result[key]=values[i]
    }
  }
  return result
}
console.log(flatten(input))
