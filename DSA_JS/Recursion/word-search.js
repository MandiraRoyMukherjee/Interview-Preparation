// Given an m x n grid of characters board and a string word, return true if word exists in the grid.

// The word can be constructed from letters of sequentially adjacent cells, where adjacent cells are horizontally or vertically neighboring. The same letter cell may not be used more than once.

 

// Example 1:


// Input: board = [["A","B","C","E"],["S","F","C","S"],["A","D","E","E"]], word = "ABCCED"
// Output: true
// Example 2:


// Input: board = [["A","B","C","E"],["S","F","C","S"],["A","D","E","E"]], word = "SEE"
// Output: true
// Example 3:


// Input: board = [["A","B","C","E"],["S","F","C","S"],["A","D","E","E"]], word = "ABCB"
// Output: false
 

// Constraints:

// m == board.length
// n = board[i].length
// 1 <= m, n <= 6
// 1 <= word.length <= 15
// board and word consists of only lowercase and uppercase English letters.
 

// Follow up: Could you use search pruning to make your solution faster with a larger board?

var exist = function(board, word) {
    const rows = board.length;
    const cols = board[0].length;

    function dfs(r, c, index) {
        //  All characters matched
        if (index === word.length) return true;

        // Out of bounds OR mismatch
        if (
            r < 0 || c < 0 ||
            r >= rows || c >= cols ||
            board[r][c] !== word[index]
        ) return false;

        // Mark as visited
        let temp = board[r][c];
        board[r][c] = '#';

        // Explore 4 directions
        const found =
            dfs(r + 1, c, index + 1) || // down
            dfs(r - 1, c, index + 1) || // up
            dfs(r, c + 1, index + 1) || // right
            dfs(r, c - 1, index + 1);   // left

        // Backtrack
        board[r][c] = temp;

        return found;
    }

    // Try starting from every cell
    for (let i = 0; i < rows; i++) {
        for (let j = 0; j < cols; j++) {
            if (dfs(i, j, 0)) return true;
        }
    }

    return false;
};

// Time Complexity
// Worst case: O(m × n × 4^L)
// Space complexity

// O(L) recursion stack