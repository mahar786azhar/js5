//========QUESTION NO:1=======//
var multiArray = [
    [], [], [] 
];


//=========QUESTION NO:2======//
var matrix = [
    [0, 1, 2, 3],
    [1, 0, 1, 2],
    [2, 1, 0, 1]
];


//=======QUESTION NO:3=======//
for (var i = 1; i <= 10; i++) {
   document.write(i + "<br>");
}


//==========QUESTION NO:4=======//
var tableNumber = +prompt("Enter table number:");
var tableLength = +prompt("Enter table length:");

document.write("<h3>Multiplication Table of " + tableNumber + "</h3>");

for (var i = 1; i <= tableLength; i++) {
    document.write(tableNumber + " x " + i + " = " + (tableNumber * i) + "<br>");
}


//=======QUESTION NO:5========//
var fruits = ["apple", "banana", "mango", "orange", "strawberry"];

for (var i = 0; i < fruits.length; i++) {
    document.write(fruits[i] + "<br>");
}


//======QUESTION NO:6====//

//=======A========//
document.write("<h3>a. Counting:</h3>");
for (var i = 1; i <= 15; i++) {
    document.write(i + ", ");
}


//=======B========//
document.write("<h3>b. Reverse counting:</h3>");
for (var i = 10; i >= 1; i--) {
    document.write(i + ", ");
}


//=======C========//
document.write("<h3>c. Even:</h3>");
for (var i = 0; i <= 20; i += 2) {
    document.write(i + ", ");
}


//=======D========//
document.write("<h3>d. Odd:</h3>");
for (var i = 1; i <= 19; i += 2) {
    document.write(i + ", ");
}
//=======E========//
document.write("<h3>e. Series (k):</h3>");
for (var i = 2; i <= 20; i += 2) {
    document.write(i + "k, ");
}

//========QUESTION NO:7======//
var A = ["cake", "apple pie", "cookie", "chips", "patties"];

var userInput = prompt("Welcome to ABC Bakery. What do you want to order?").toLowerCase();

var itemFound = false;

for (var i = 0; i < A.length; i++) {
    if (A[i] === userInput) {
        itemFound = true;
        document.write(userInput + " is available at index " + i + " in our bakery.");
        break;
    }
}

if (!itemFound) {
    document.write("We are sorry. " + userInput + " is not available in our bakery.");
}

//===========QUESTION NO:8==========//
var A = [24, 53, 78, 91, 12];

var largest = A[0];

for (var i = 1; i < A.length; i++) {
    if (A[i] > largest) {
        largest = A[i];
    }
}

document.write("Array items: " + A + "<br>");
document.write("The largest number is: " + largest);


//=======QUESTION NO:9========//
var A = [24, 53, 78, 91, 12];

var smallest = A[0];

for (var i = 1; i < A.length; i++) {
    if (A[i] < smallest) {
        smallest = A[i];
    }
}

document.write("Array items: " + A + "<br>");
document.write("The smallest number is: " + smallest);


//=======QUESTION NO:10=======//
document.write("<h3>Multiples of 5 from 1 to 100:</h3>");

for (var i = 5; i <= 100; i += 5) {
    document.write(i + ", ");
}

