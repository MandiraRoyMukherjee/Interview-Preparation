// Given the root of a binary tree, return the level order traversal of its nodes' values. (i.e., from left to right, level by level).

 

// Example 1:


// Input: root = [3,9,20,null,null,15,7]
// Output: [[3],[9,20],[15,7]]
// Example 2:

// Input: root = [1]
// Output: [[1]]
// Example 3:

// Input: root = []
// Output: []


var levelOrder = function(root) {
    if(root == null) return []
    const queue= [root]
    let i=0
    const result=[]

    while(i<queue.length){
         let levelSize = queue.length - i; 
        const currentLevel = [];
         for (let j = 0; j < levelSize; j++) {
        const node= queue[i++]
        currentLevel.push(node.val)
    if (node.left) queue.push(node.left);
    if (node.right) queue.push(node.right);
    }
    result.push(currentLevel);
    }
    return result



};

// 👉 Time Complexity: O(n)
// 👉 Space Complexity: O(n)