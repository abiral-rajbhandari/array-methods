/*
* Spread Operator: (copy & paste)
    - When you use ..., you are telling the computer:
      1) Go inside this variable.
      2) Grab every individual item/property inside it.
      3) Paste them exactly where I am standing right now.
*/

//* Use Cases and Examples:
//* 1) Copying Arrays and Objects: It creates a shallow copy of an original array or object, preventing accidental mutation of   the source data.
const original = [1, 2, 3];
const copy = [...original];
// copy is a new array [1, 2, 3], separate from 'original'

//* 2) Merging arrays and objects:
const arr1 = [1, 2];
const arr2 = [3, 4];
const combined = [...arr1, ...arr2]; // [1, 2, 3, 4]

const obj1 = {
  name: "Abiral",
  age: 22,
};
const obj2 = {
  height: "six feet",
  occupation: "software engineer",
  name: "Abiral Man Rajbhandari",
};

const merged = { ...obj1, ...obj2 }; // here it will create a new object and if two objects have same key then right side will override it.

/* merged = {
    name: "Abiral Man Rajbhandari",
    age: 22,
    height: "six feet",
    occupation: "software engineer",
}
*/
