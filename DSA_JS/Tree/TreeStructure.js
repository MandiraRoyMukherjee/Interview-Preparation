// Define a class for each node of the binary tree
class TreeNode {
  constructor(value) {
    this.value = value;
    this.left = null;
    this.right = null;
  }
}

// Build the binary tree:
//       1
//      / \
//     2   3
//    / \
//   4   5

const root = new TreeNode(1);
root.left = new TreeNode(2);
root.right = new TreeNode(3);
root.left.left = new TreeNode(4);
root.left.right = new TreeNode(5);

// Inorder Traversal: Left → Root → Right
function inorderTraversal(node) {
  if (node === null) return;
  inorderTraversal(node.left);
  console.log(node.value);
  inorderTraversal(node.right);
}
var preorderTraversal = function(root) {
  if (root === null) return;
  console.log(root.value);
  preorderTraversal(root.left);
  preorderTraversal(root.right);
};
var postorderTraversal = function(root) {
  if (root === null) return;
  postorderTraversal(root.left);
  postorderTraversal(root.right);
  console.log(root.value);
};
var levelOrder = function(root) {
  if (!root) return [];

  const queue = [root];
  const result = [];

  while (queue.length > 0) {
    const node = queue.shift();   // remove front node
    result.push(node.data);       // print/store value

    if (node.left) queue.push(node.left);   // add left child
    if (node.right) queue.push(node.right); // add right child
  }

  return result;
};

// Call the function
console.log("Inorder Traversal Output:");
inorderTraversal(root);

// Inorder Traversal Output:
// 4
// 2
// 5
// 1
// 3
//left -> root -> right
// Preorder Traversal (Root → Left → Right)
// Postorder Traversal (Left → Right → Root)
//         1
//       /   \
//      2     3
//     / \     \
//    4   5     6

// Preorder → 1 2 4 5 3 6
// Inorder → 4 2 5 1 3 6
// Postorder → 4 5 2 6 3 1
// Level Order → 1 2 3 4 5 6

// 👉 Key difference:

// DFS (Pre/In/Post) → go deep first
// BFS (Level Order) → go level by level