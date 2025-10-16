//Task 1: Create the Order System

let orders = [
    ["Latte","Tea", "Espresso"],
    ["Croissant", "Muffin", "Bagel"]
]

//Task 2: Log the number of drinks and number of pastries by using .length on each row.
console.log("First row length:"+ orders[0].length);
console.log("Second row length:"+ orders[1].length);

//Task 3: Access Orders Using Bracket Notation
console.log("Order 1:" + orders[0][0] +" & "+ orders[1][0]);
console.log("Order 2:" + orders[0][1] +" & "+ orders[1][1]);
console.log("Order 3:" + orders[0][2] +" & "+ orders[1][2]);

//Task 4: Access Orders Dynamically with Variables
let row1 = 0;
let row2 = 1;
let item1 = 0;
let item2 = 1;
let item3 = 2;

console.log("Order 1:" + orders[row1][item1] +" & "+ orders[row2][item1]);
console.log("Order 2:" + orders[row1][item2] +" & "+ orders[row2][item2]);
console.log("Order 3:" + orders[row1][item3] +" & "+ orders[row2][item3]);

//Task 5: Write a loop that logs all the items in the drink category, ensuring the loop dynamically adjusts to the number of items using .length.

for (let i=0; i<orders.length+1;i++){
    console.log(orders[0][i]);
}

//Task 6: Add a New Order & Track Length
orders[0].push("Flat White");
console.log("New length:"+ orders[0].length);
let item4 = 3;
console.log("New order item:"+ orders[row1][item4]);






