//functions in js
function showMessage() {
    console.log("Hello, this is a message from showMessage function.");
}
showMessage(); // Calling the function to display the message

//function with parameters
function sumOfNumbers(a, b) {
    console.log(a + b);
}
sumOfNumbers(10, 20); //Calling the function with arguments 10 and 20

//function with return value
function mulResult(x, y) {
    return x * y;
}
const result = mulResult(10, 20); // Calling the function and storing the return value
console.log("Multiplication: " + result); // Displaying the result

//ES6 new function syntax - Arrow function
const first = () =>{ // Arrow function without parameters(fat arrow)
    console.log("This is an arrow function.");
}
first(); // Calling the arrow function

//arrow function with parameters
const addNumbers = (a, b) => {
    console.log("Addition is: " + (a + b));
}
addNumbers(15, 25); // Calling the arrow function with arguments 15 and 25

//arrow function in a simpler way(if it contains single statement)
const addNum1 = (a, b) => a+b;//implicit return
console.log("Sum is:",addNum1(30, 40));

//arrow function with return value
const mulNum = (a, b) => {
    return a * b;
}
const res = mulNum(5, 6); // Calling the arrow function and storing the return value
console.log("Multiplication is: " + res); // Displaying the result

//in a simple way
const mulNum1 = (a, b) => a * b; //implicit return
const res1 = mulNum1(7, 8);
console.log("Multiplication is: " + res1); // Displaying the result