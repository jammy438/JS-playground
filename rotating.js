// EASY:
// 1. Rotate an array right by 1 step
function rotateRightByOne(arr) {
  const n = arr.length;
  arr.unshift(...arr.splice(n - 1, 1));
  return arr;
}
console.log(rotateRightByOne([1, 2, 3, 4, 5])); // Expected: [5, 1, 2, 3, 4]

// 2. Rotate an array left by 1 step
function rotateLeftByOne(arr) {
  const n = arr.length;
  arr.push(...arr.splice(n - n, 1));
  return arr;
}
console.log(rotateLeftByOne([1, 2, 3, 4, 5])); // Expected: [2, 3, 4, 5, 1]

//MEDIUM:
// 3. Rotate an array right by k steps
function rotateRight(arr, k) {
  const n = arr.length; //determine the length of the array
  const rotateBy = k % n; //modulo - shows the remainder

  arr.unshift(...arr.splice(n - rotateBy, rotateBy)); //add to the array (spread the array, splice (position, how many)
  return arr;
}
console.log(rotateRight([1, 2, 3, 4, 5], 2)); // Expected: [4, 5, 1, 2, 3]

// 4. Rotate an array left by k steps
function rotateLeft(arr, k) {
  const n = arr.length;
  const rotateBy = k % n;
  arr.push(...arr.splice(n - n, rotateBy));
  return arr;
}
console.log(rotateLeft([1, 2, 3, 4, 5], 3)); // Expected: [4, 5, 1, 2, 3]

// 5. Rotate a string left by k steps
function rotateStringLeft(str, k) {
  const char = str.split(""); // split the string into characters
  const n = str.length; // identify string length
  const rotateBy = k % n; // find modulo
  char.push(...char.splice(n - n, rotateBy)); // add to end
  return char.join(""); // add characters back to be stirng
}
console.log(rotateStringLeft("abcdef", 2)); // Expected: "cdefab"

//HARDER:
// 6. Rotate a 2D matrix (NxN) 90° clockwise
function rotateMatrixClockwise(matrix) {
  // pseudo code: all of top row is now a collumn going dow right
  // 1:left 2 to 3, 3:down 2 to 9, 9:right 2 to 7, 7: up 2 1
}
console.log(
  rotateMatrixClockwise([
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9],
  ])
);
// 7. Rotate a 2D matrix (NxN) 90° counter-clockwise
function rotateMatrixCounterClockwise(matrix) {
  // your code here
}
console.log(
  rotateMatrixCounterClockwise([
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9],
  ])
);
// 8. Rotate a linked list right by k positions
function rotateLinkedList(head, k) {
  // your code here
}
console.log("Check manually with a linked list: 1→2→3→4→5, k=2");
// Expected output (linked list): 4 → 5 → 1 → 2 → 3

//HARDEST:
// 9. Rotate a 2D matrix in-place (90° clockwise)
function rotateMatrixInPlace(matrix) {
  // your code here
}
const matInPlace = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9],
];
rotateMatrixInPlace(matInPlace);
console.log(matInPlace);
// Expected: [[7, 4, 1], [8, 5, 2], [9, 6, 3]]

// 10. Rotate an image (matrix with colors) 180° in-place
function rotateImage180(matrix) {
  // your code here
}
const mat180 = [
  [1, 2],
  [3, 4],
];
rotateImage180(mat180);
console.log(mat180);
// Expected: [[4, 3], [2, 1]]
