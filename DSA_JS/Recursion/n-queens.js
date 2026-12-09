// The n-queens puzzle is the problem of placing n queens on an n x n chessboard such that no two queens attack each other.

// Given an integer n, return all distinct solutions to the n-queens puzzle. You may return the answer in any order.

// Each solution contains a distinct board configuration of the n-queens' placement, where 'Q' and '.' both indicate a queen and an empty space, respectively.

 

// Example 1:


// Input: n = 4
// Output: [[".Q..","...Q","Q...","..Q."],["..Q.","Q...","...Q",".Q.."]]
// Explanation: There exist two distinct solutions to the 4-queens puzzle as shown above
// Example 2:

// Input: n = 1
// Output: [["Q"]]
 

// Constraints:

// 1 <= n <= 9

var solveNQueens = function(n) {

    const board= Array.from(
        {length:n},
        ()=>Array(n).fill(".")
    )
    const result =[]

    function isSafe(row,col){
        //same col
        for(let i=0;i<row; i++){
           if( board[i][col] =='Q')
           {
            return false
           }
        }

        //check upper left
        for(let i=row-1,j=col-1; i>=0 && j>=0; i--,j--){
             if (board[i][j] === "Q") {
                return false;
            }
        }

        //check upper right 
           for (let i = row - 1, j = col + 1;
             i >= 0 && j < n;
             i--, j++) {

            if (board[i][j] === "Q") {
                return false;
            }
        }

        return true
        

    }

    function backtrack(row){
        if(row === n){
            result.push(board.map((r)=>r.join("")))
            return 
        }

        for(let col=0; col <n; col++){
            if(isSafe(row,col)){
                board[row][col]="Q"
                backtrack(row+1)
                board[row][col]="."
            }
        }
    }

    backtrack(0)
    return result
    
};

// The time complexity is O(N × N!) 
// because we explore possible queen placements using backtracking, 
// and each safety check takes O(N) time.
//  The auxiliary space complexity is O(N²) for the chessboard,
//  plus O(N) for the recursion stack. Output space is excluded