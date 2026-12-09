// You are given an integer array coins representing coins of different denominations and an integer amount representing a total amount of money.

// Return the fewest number of coins that you need to make up that amount. If that amount of money cannot be made up by any combination of the coins, return -1.

// You may assume that you have an infinite number of each kind of coin.

 

// Example 1:

// Input: coins = [1,2,5], amount = 11
// Output: 3
// Explanation: 11 = 5 + 5 + 1
// Example 2:

// Input: coins = [2], amount = 3
// Output: -1
// Example 3:

// Input: coins = [1], amount = 0
// Output: 0

var coinChange = function(coins, amount) {
let dp = Array(amount + 1).fill(-1);
    function solve(rem){
         if(rem == 0){
                return 0
            }
            if(rem <0){
                return Infinity
            }
             if (dp[rem] !== -1) {
            return dp[rem];
        }
            let mincoin=Infinity
        for(let coin of coins){
           let result=solve(rem-coin)
           mincoin=Math.min(mincoin,1+result)
        }
       return dp[rem] = mincoin

    }
    let ans = solve(amount)

    return ans===Infinity ? -1: ans
    
};