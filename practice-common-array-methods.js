

//useing the .length property to track the number of items in the café’s order system dynamically.

//Task 1: Create the Order System

let drinksArray = ["Latte", "Tea", "Espresso"]
let pastriesArray = ["Croissant", "Muffin","Bagel"];

//Task 2: Log the number of drinks and number of pastries by using .length on each row.

console.log("Total number of drinks : " + drinksArray.length);
console.log("Total number of pastries : " + pastriesArray.length);


//Task 3: Access Orders Using Bracket Notation
console.log("Order 1: " + drinksArray[0] + " and " + pastriesArray[2]); 
console.log("Order 2: " + drinksArray[1] + " and " + pastriesArray[1]); 
console.log("Order 3: " + drinksArray[2] + " and " + pastriesArray[0]); 

//Task 4: Access Orders Dynamically with Variables

let drinkDynamically= 2;
let pastryDynamically = 1;
console.log("Dynamic order : " + drinksArray[drinkDynamically] + " and " + pastriesArray[pastryDynamically]);


//Task 5: Write a loop that logs all the items in the drink category, ensuring the loop
//dynamically adjusts to the number of items using .length.

for (i=0;i<drinksArray.length;i++)
{
console.log("Drink no " + (i+1) + " "+drinksArray[i]);
}

//Task 6: Add a New Order & Track Length

const input = require('readline-sync');
let newDrink = input.question("Enter new Drink : ");
let newPastry = input.question("Enter new Pastry : ");

drinksArray.push(newDrink);
pastriesArray.push(newPastry);
console .log ("updated drink list with new order : " + drinksArray);
console.log ("updated pastry list with new order : " + pastriesArray);
console.log("Total number of drinks : " + drinksArray.length);
console.log("Total number of pastries : " + pastriesArray.length)

// Declare two variables and use them with bracket notation to log the selected orded dynamically.


let drinkNewOrder = drinksArray.length - 1; 
let pastriesNewOrder = pastriesArray.length -1; 

console.log("New order: " + drinksArray[drinkNewOrder] + " and " + pastriesArray[pastriesNewOrder]);
