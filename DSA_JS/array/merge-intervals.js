// Given an array of intervals where intervals[i] = [starti, endi], merge all overlapping intervals, and return an array of the non-overlapping intervals that cover all the intervals in the input.

 

// Example 1:

// Input: intervals = [[1,3],[2,6],[8,10],[15,18]]
// Output: [[1,6],[8,10],[15,18]]
// Explanation: Since intervals [1,3] and [2,6] overlap, merge them into [1,6].
// Example 2:

// Input: intervals = [[1,4],[4,5]]
// Output: [[1,5]]
// Explanation: Intervals [1,4] and [4,5] are considered overlapping.
// Example 3:

// Input: intervals = [[4,7],[1,4]]
// Output: [[1,7]]
// Explanation: Intervals [1,4] and [4,7] are considered overlapping.

var merge = function(arr) {
const n = arr.length;

  // Sort the intervals by starting value
  arr.sort((a, b) => a[0] - b[0]);

  const ans = [];

  for (let i = 0; i < n; i++) {
    // If no overlap, add the interval directly
    if (ans.length === 0 || arr[i][0] > ans[ans.length - 1][1]) {
      ans.push(arr[i]);
    } else {
      // Overlapping intervals, merge them
      ans[ans.length - 1][1] = Math.max(ans[ans.length - 1][1], arr[i][1]);
    }
  }
return ans
    
};