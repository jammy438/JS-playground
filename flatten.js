//flattening nested arrays - removing the layers
function flattenArray(arr) {
  // your code
  //pseudocode: if element is an array, flatten it, else, treat it as a value and store it then return array of vales.
  //
  const result = []; // is to store for values not dictionary
  for (let num of arr) {
    // for x of y - of is for values
    if (Array.isArray(num)) {
      // function to check type in this case of number
      const flattenSubArray = flattenArray(num);
      for (flat of flattenSubArray) {
        result.push(flat);
      }
    } else {
      result.push(num);
    }
  }
  return result;
}

console.log(flattenArray([1, [2, [3, 4]], 5]));
// Expected: [1, 2, 3, 4, 5]
console.log(SumNestedArrays([1, [2, [3, 4]], 8]));
// Sum of Nested Arrays

//Write a recursive function that takes a nested array of numbers
//it should return the sum of all the numbers.
//psuedo code: if array then sum together then carry back to result

function SumNestedArrays(arr) {
  let total = 0; // number accumulator
  for (let num of arr) {
    //iterate through array
    if (Array.isArray(num)) {
      //check type
      total = total + SumNestedArrays(num);
    } else {
      total = total + num;
    }
  }
  return total;
}
