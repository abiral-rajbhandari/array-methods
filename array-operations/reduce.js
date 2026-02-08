/*
we have an array of objects. now based on the property category property we have to put these objects into one single array
reduce() is used to reduce an array of elements into one singular value like:

1) Total cost
2) Group the data (objects inside an array) into singular array based on their properties

const groupedItems = {
    Fruit: [{name: "Apple", category: "Fruit"}, {name: "Orange", category: "Fruit"}],
    Vegetable: [{...}, {...}]
}  
                        
const groupedItems = {
    category: []
    Fruit : []
}


* Note:

const obj = {
  Fruit: "Apple",
  Vegetable: "Onion"
};

* We can access values inside object like:
    1) obj.Fruit // "Apple"
    2) obj["Fruit"] // "Apple"

* if we do this:
    if(!obj.username){
    obj.username = "" // this will create: username: ""
    obj.username += "Abiral" // "" + "Abiral" == "Abiral"
}
*/

//*********************** Group the objects based on properties: **************************//
const items = [
  { name: "Apple", category: "Fruit" },
  { name: "Onion", category: "Vegetable" },
  { name: "Orange", category: "Fruit" },
  { name: "Lettuce", category: "Vegetable" },
];

const groupedItems = items.reduce((groupedItems, item) => {
  const category = item.category; // category = "Fruit"
  if (!groupedItems[category]) {
    groupedItems[category] = [];
  }
  groupedItems[category].push(item);
  return groupedItems;
}, {});

console.log(groupedItems);

//****************** Calculate total cost of the products from the user's cart: *************//
const cart = [
  { name: "Apple", price: 200 },
  { name: "Onion", price: 120 },
  { name: "Orange", price: 150 },
  { name: "Lettuce", price: 300 },
];

// Using forEach()
let sum = 0; // 1st sum = 0
// it will execute this callback function for each array item
// it will return the sum = 770 to the forEach() which we can access with totalCost variable
const totalCost = cart.forEach((product) => {
  sum = sum + product.price; // 2nd reassign sum = 0 + 200
});

console.log("Total Price: " + totalCost);

// Using Reduce()
const total = cart.reduce((total, product) => {
  return total + product.price;
}, 0);

console.log("Total Cost: " + total);
