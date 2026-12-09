// Input: a[] = [11, 7, 1, 13, 21, 3, 7, 3], b[] = [11, 3, 7, 1, 7]
// Output: true
// Explanation: b[] is a subset of a[]

//solution 1

function isSubset(a, b) {
    // Your code here
    
    const hashmap = new Map()

    for( let i=0; i< b.length ;i++) {
        if( !hashmap.has(b[i])){
            hashmap.set(b[i], 1)
        } else {
            hashmap.set(b[i], hashmap.get(b[i]) + 1)
        }
    }

//  for( let el in hashmap){
//      console.log ( el,hashmap[el])
//  }


    for( let i =0; i< a.length ;i++){
        if( hashmap.has(a[i])) {
            let existingValue = hashmap.get(a[i])
            hashmap.set(a[i], existingValue - 1)
    }
//  console.log(hashmap[el])
}
//   console.log ( el,hashmap[el])
    for(const [key, value] of hashmap.entries()){
        if(value >= 1){
            return false
        }
    }

return true


}

//solution 2

function isSubset(a, b) {
    // Your code here
    
    let hashmap ={}

for( let i=0; i< b.length ;i++){
 if( !hashmap[b[i]]){
     hashmap[b[i]] =1
 }
 else{
     hashmap[b[i]] +=1
 }
}

//  for( let el in hashmap){
//      console.log ( el,hashmap[el])
//  }


for( let i =0; i< a.length ;i++){
 
if( hashmap[a[i]] && hashmap[a[i]] > 0){
   hashmap[a[i]] -=1
}
//  console.log(hashmap[el])
}
//   console.log ( el,hashmap[el])
for( let el in hashmap){
if(hashmap[el] >= 1){
 return false
}
}

return true


}