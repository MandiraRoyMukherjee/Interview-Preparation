// Given two strings s and t, return true if t is an anagram of s, and false otherwise.

 

// Example 1:

// Input: s = "anagram", t = "nagaram"

// Output: true

// Example 2:

// Input: s = "rat", t = "car"

// Output: false

var isAnagram = function(s, t) {
    let sarr= s.split("")
let tarr=t.split("")
let scount=0,tcount=0;
let shashmap={}
let thashmap={}

for(let i=0; i< sarr.length; i++){
    if( !shashmap[sarr[i]]){
        shashmap[sarr[i]] =1
    }
    else{
        shashmap[sarr[i]] +=1
    }
    
}

for(let i=0; i< tarr.length; i++){
    if( !thashmap[tarr[i]]){
        thashmap[tarr[i]] =1
    }
    else{
        thashmap[tarr[i]] +=1
    }
    
}

function areMapsEqual(map1, map2) {
    let keys1 = Object.keys(map1);
    let keys2 = Object.keys(map2);

    if (keys1.length !== keys2.length) return false;



    for (let key of keys1) {
        if (map1[key] !== map2[key]) return false;
    }

    return true;
}
return (areMapsEqual(shashmap,thashmap))


    
};