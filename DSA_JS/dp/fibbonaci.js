// Memoization:

var fib = function(n) {

    if (n <= 1) {
        return n;
    }

    let dp = Array(n + 1).fill(0);

    // Base cases
    dp[0] = 0;
    dp[1] = 1;

    // Build answers from bottom to top
    for (let i = 2; i <= n; i++) {
        dp[i] = dp[i - 1] + dp[i - 2];
    }

    return dp[n];
};

console.log(fib(5)); // 5

// Tabulation:


var fib = function(n) {

    if (n <= 1) {
        return n;
    }

    let dp = Array(n + 1).fill(0);

    // Base cases
    dp[0] = 0;
    dp[1] = 1;

    // Build answers from bottom to top
    for (let i = 2; i <= n; i++) {
        dp[i] = dp[i - 1] + dp[i - 2];
    }

    return dp[n];
};

console.log(fib(5)); // 5
// Approach	Time	Auxiliary space
// Brute force recursion	O(2ⁿ)	O(n)
// Memoization	O(n)	O(n)
// Tabulation	O(n)	O(n)
// Space optimization	O(n)	O(1)