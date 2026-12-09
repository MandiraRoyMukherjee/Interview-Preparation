// Given an integer array nums of unique elements, return all possible subsets (the power set).

// The solution set must not contain duplicate subsets. Return the solution in any order.

 

// Example 1:

// Input: nums = [1,2,3]
// Output: [[],[1],[2],[1,2],[3],[1,3],[2,3],[1,2,3]]
// Example 2:

// Input: nums = [0]
// Output: [[],[0]]

var subsets = function(nums) {
      const result = [];

  function backtrack(index, current) {
    // Base case: we've considered all elements
    if (index === nums.length) {
      result.push([...current]);
      return;
    }
    current.push(nums[index])
    backtrack(index + 1, current);
    current.pop();
    backtrack(index + 1, current);
  }

  backtrack(0, []);
  return result;
    
};

// Auxiliary space: \(O(n)\), excluding output.



// Output space: \(O(n \times 2^n)\), because we store all subsets.



// Total space: \(O(n \times 2^n)\), including output.