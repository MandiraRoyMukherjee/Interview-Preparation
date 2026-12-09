// Rate Limiter
// Problem Statement

// You are given an array of integers requests, where each element represents the timestamp of an incoming API request. The timestamps are sorted in non-decreasing order.

// Implement a rate limiter that determines whether each incoming request should be allowed or rejected.

// The rate limiter has two parameters:
// - limit: The maximum number of requests allowed within a time window.
// - windowSize: The duration of the sliding time window.
// A request arriving at timestamp t is allowed only if fewer than limit previously accepted requests exist within the time interval (t - windowSize, t].

// If the request is allowed, it counts towards the limit. If it is rejected, it does not count towards the limit.

// Return a boolean array where:
// - true indicates that the request is allowed.
// - false indicates that the request is rejected.
// Function Signature
// function rateLimiter(requests, limit, windowSize) {
//     // Your implementation
// }


// Example 1
// Input:
// requests = [1, 2, 3, 5, 6, 10]
// limit = 3
// windowSize = 5

// Output:
// [true, true, true, false, true, true]


// Explanation
// - Timestamp 1: Allowed (1 request).
// - Timestamp 2: Allowed (2 requests).
// - Timestamp 3: Allowed (3 requests).
// - Timestamp 5: Rejected (already 3 accepted requests in the window).
// - Timestamp 6: Allowed (timestamp 1 has expired).
// - Timestamp 10: Allowed (previous requests outside the current window expire).
// Example 2
// Input:
// requests = [1, 1, 2, 3, 4, 6, 7]
// limit = 2
// windowSize = 3

// Output:
// [true, true, false, false, true, true, true]


// Constraints
// - \(0 \leq requests.length \leq 10^5\)
// - \(1 \leq limit \leq 10^5\)
// - \(1 \leq windowSize \leq 10^9\)
// - Timestamps are non-negative integers.
// - Requests are sorted in non-decreasing order.
// - Duplicate timestamps are allowed.
// Expected Complexity
// - Target time complexity: O(n)
// - Auxiliary space complexity: O(n)


function rateLimiter(requests, limit, windowSize) {
    let result = [];
    let allowed = [];

    for (let i = 0; i < requests.length; i++) {
        let currentTime = requests[i];
        let windowStart = currentTime - windowSize;

        let count = 0;

        // Check all previously accepted requests
        for (let j = 0; j < allowed.length; j++) {
            if (
                allowed[j] > windowStart &&
                allowed[j] <= currentTime
            ) {
                count++;
            }
        }

        if (count < limit) {
            allowed.push(currentTime);
            result.push(true);
        } else {
            result.push(false);
        }
    }

    return result;
}

console.log(rateLimiter([1, 2, 3, 5, 6, 10], 3, 5));
