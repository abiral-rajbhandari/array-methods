/*
*slice() method: 
Think of slice like taking a photo of a piece of cake. You get a copy of that section, but the actual cake stays exactly the same.

Behavior: Non-mutating (it does not change the original array).
Purpose: To extract a specific portion of an array into a new array.
Syntax: array.slice(startIndex, endIndex)
Note: It includes the start index but stops before the end index.
*/
const fruits = ["apple", "banana", "strawberry", "pineapple"];

const rareFruits = fruits.slice(0, 3); // Get items from index 0 to 3 (index 3 is excluded)
console.log(rareFruits); // new array (rarefruits) = ["apple", "banana", "strawberry"];
console.log(fruits); // ["apple", "banana", "strawberry", "pineapple"] (Original is unchanged)
