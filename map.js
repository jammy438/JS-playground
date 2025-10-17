// EASY: Square the Numbers
function squareNumbers(nums) {
    // Use map() with a clear parameter name
    return nums.map(num => num * num);
}

// MEDIUM: Capitalize Words
function capitalizeWords(words) {
    // Use map() here 
    
    // pseudocode:
    //Pick the first character → uppercase it.
    //Take the rest & leave as is
    //Join them & return for that word
    //Let map() do it for all words
    
    return words.map(word =>
        word ? word.charAt(0).toUpperCase() + word.slice(1) : ""
    );
}

// Tests
console.log(squareNumbers([1, 2, 3, 4]));
// Expected: [1, 4, 9, 16]

console.log(capitalizeWords(["hello", "world", "javascript"]));
// Expected: ["Hello", "World", "Javascript"]

// HARD: Word Lengths Mapping
function wordLengths(sentence) {
    const words = sentence.split(" ");
    // Use map() to create [word, length] pairs
    const pairs = words.map(word => ([word, word.length ]) );
  
    // Convert pairs into an object
    return Object.fromEntries(pairs);
  }
  // Test
  console.log(wordLengths("hello world from javascript"));
  // Expected: { hello: 5, world: 5, from: 4, javascript: 10 }

  