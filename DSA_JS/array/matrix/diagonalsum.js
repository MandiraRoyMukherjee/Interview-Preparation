let matrix = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
];

let sum = 0;

for (let i = 0; i < matrix.length; i++) {
    sum += matrix[i][i];
}

console.log(sum); // 15

let sum = 0;
let n = matrix.length;

for (let i = 0; i < n; i++) {
    sum += matrix[i][n - 1 - i];
}

console.log(sum); // 15


// | Operation | Formula |
// |---|---|
// | Primary diagonal | matrix[i][i] |
// | Secondary diagonal | matrix[i][n-1-i] |
// | Above primary diagonal | j > i |
// | Below primary diagonal | i > j |
// | Both diagonals | i === j || i + j === n-1 |