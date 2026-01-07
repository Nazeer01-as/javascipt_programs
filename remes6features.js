//es6+features
//how to define a multi-line string 
//with backtick(``)
let des =`ES6 (ECMAScript 2015) introduced several new features to JavaScript, including:
arrow functions, template literals, destructuring assignment, default parameters, rest and spread operators, classes, modules, promises, and more. These features enhance the language's capabilities and improve code readability and maintainability. ES6+ refers to versions of ECMAScript released after ES6, which continue to add new features and improvements to the language.`;
console.log(des);

//string interpolation
let fname = "Nazeer";
let lname = "Shaik";
console.log(`${fname} ${lname}`); //string interpolation

//array destructuring
const pnames = ["Apple", "Dell", "HP"];
let [brand1, brand2, brand3] = pnames;
console.log(brand1); //Apple
console.log(brand2); //Dell
console.log(brand3); //HP

//object destructuring
const movieinfo = {
    title: "Inception",
    director: "Christopher Nolan",
    year: 2010
};
let {title, director, year} = movieinfo;
console.log(title); //Inception
console.log(director); //Christopher Nolan
console.log(year); //2010
