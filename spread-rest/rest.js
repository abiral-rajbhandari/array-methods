// spread: copy all the items from an array and paste those items into another array
// rest: take all the items and put it into an array or object

//* Function Parameters:
function sumAll(...numbers) { 
  // All the numbers you pass in get "packed" into an array called 'numbers'
  return numbers.reduce((acc, curr) => acc + curr, 0);
}

console.log(sumAll(1, 2));          // numbers is [1, 2]
console.log(sumAll(10, 20, 30, 40)); // numbers is [10, 20, 30, 40]

//* Destructuring:
// With Arrays:
const runners = ['Gold', 'Silver', 'Bronze', 'Alex', 'John', 'Sarah'];

const [first, second, third, ...everyoneElse] = runners;

console.log(first);        // 'Gold'
console.log(everyoneElse); // ['Alex', 'John', 'Sarah'] (The "rest" of the runners)

// With Objects:
const user = {
  name: 'Alex',
  age: 25,
  email: 'alex@example.com',
  city: 'New York'
};

const { name, email, ...metadata } = user;

console.log(name);     // 'Alex'
console.log(metadata); // { age: 25, city: 'New York' } (The "rest" of the properties)