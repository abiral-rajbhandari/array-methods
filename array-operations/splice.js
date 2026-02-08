/*
*splice() method:
Think of splice like actual surgery. You are cutting into the array to remove pieces, and optionally, sewing new pieces back in.

Behavior: Mutating (it changes the original array).
Purpose: To add, remove, or replace elements in an existing array.
Syntax: array.splice(startIndex, deleteCount, item1, item2, ...)
*/

const colors = ["Red", "Green", "Blue"];

// At index 1, remove 1 item and add 'Yellow' and 'Pink'
const removedItems = colors.splice(1, 1, "Yellow", "Pink");

console.log(colors); // ['Red', 'Yellow', 'Pink', 'Blue'] (Original is changed!)
console.log(removedItems); // ['Green'] (It returns what was cut out)
