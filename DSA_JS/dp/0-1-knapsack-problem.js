// Given two arrays, val[] and wt[], where each element represents the value and weight of an item respectively, and an integer W representing the maximum capacity of the knapsack (the total weight it can hold).

// Put the items into the knapsack such that the total value obtained is maximum without exceeding the capacity W.

// Note: You can either include an item completely or exclude it entirely — fractional selection of items is not allowed. Each item is available only once.

// Examples :

// Input: W = 4, val[] = [1, 2, 3], wt[] = [4, 5, 1]
// Output: 3
// Explanation: Choose the last item, which weighs 1 unit and has a value of 3.
// Input: W = 3, val[] = [1, 2, 3], wt[] = [4, 5, 6] 
// Output: 0
// Explanation: Every item has a weight exceeding the knapsack's capacity (3).
// Input: W = 5, val[] = [10, 40, 30, 50], wt[] = [5, 4, 2, 3] 
// Output: 80
// Explanation: Choose the third item (value 30, weight 2) and the last item (value 50, weight 3) for a total value of 80.
// Constraints:

// 1 ≤ W, val.size(), val[i], wt[i] ≤ 103
// wt.size() = val.size()

class Solution {
    knapsack(W, val, wt) {
        // code here
        let n=val.length
       let dp = Array.from(
           { length: n },
           () => Array(W + 1).fill(-1)
       );
        
        function solve(index, W){
            
            if(index == wt.length || W == 0){
                return 0
            }
            if (dp[index][W] !== -1) {
                           return dp[index][W];
                       }
            
            let take=0
            if(wt[index]<=W){
                take= val[index] + solve(index+1, W-wt[index])
            }
            
            let nottake=solve(index+1,W)
            dp[index][W]=Math.max(take,nottake)
            
            return dp[index] [W]
            
            
        }
        
        return solve(0,W)
        
    }
}

// Here is the 1D space-optimized 0/1 Knapsack code using Tabulation (Bottom-Up).


class Solution {
    knapsack(W, val, wt) {

        let n = val.length;

        // 1D DP array
        let dp = Array(W + 1).fill(0);

        for (let i = 0; i < n; i++) {

            // Backward iteration is important
            for (let w = W; w >= wt[i]; w--) {

                let take = val[i] + dp[w - wt[i]];

                let notTake = dp[w];

                dp[w] = Math.max(take, notTake);
            }
        }

        return dp[W];
    }
}
// Approach	Time Complexity	Space Complexity
// Recursion (without DP)	\(O(2^n)\)	\(O(n)\)
// 2D Memoization	\(O(n \times W)\)	\(O(n \times W)\)
// 2D Tabulation	\(O(n \times W)\)	\(O(n \times W)\)
// 1D Optimized Tabulation	\(O(n \times W)\)	\(O(W)\)