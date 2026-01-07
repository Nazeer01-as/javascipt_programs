//arrays in js
let pnames = ["LG", "SAMSUNG", "REALME", "MOTO",];//literal syntax

let price = new Array(55000, 65000, 75000, 85000);//object syntax
console.log(price[2]); // accessing array element
for (let names of pnames) {
    console.log(names);
}

//for each method
let names = pnames.forEach((values) => { //callback function
    console.log(values);
})

//to add
//push method to add element at the end
//unshift method to add element at the beginning
//splice method to add element at specific position
pnames.push("APPLE");
pnames.unshift("OPPO");
pnames.splice(2, 0, "VIVO"); // at index 2, delete 0 elements, add VIVO
console.log(pnames);

//replace
pnames[3] = "NOKIA"; // replacing element at index 3
console.log(pnames);

//delete
//pop() method removes the last element
//shift() method removes the first element
//delete() removes element at specific index
//pnames.pop();
//pnames.shift();
//delete pnames[2]; // deletes element at index 1
//console.log(pnames);

//length property
console.log( pnames.length);

//to get portion of array value(slice)
console.log( pnames.slice(2,4)); // from index 1 to 3
console.log( pnames.slice(-4,-2)); // from index 1 to end

//sort method
console.log( pnames.sort()); // sorts the array in ascending order
//reverse method
console.log( pnames.reverse()); // reverses the array order
console.log(price.sort()); // numeric sort ascending

//array new methods(ES6)
//reduce method
let sum = price.reduce((total, value)=> {
    return (total+value);
})
console.log(sum);

//map method
const offerPrice = price.map((value) => {
    return value - 5000;
})
console.log(offerPrice);

//to concatenate two arrays
const pnames1 = ["LG", "SAMSUNG",];
console.log( [pnames.concat(pnames1) ]); // concatenated array

//spread operator to copy array
let pnames2 = [...pnames,...pnames1];
console.log(pnames2);

//we need to explore remaining methods(filter,find,findIndex,every,some)

//fliter method
const filteredPrices = price.filter((value) => {
    console.log(value);
    return value > 60000;
});
console.log("Filtered Prices:", filteredPrices);
//find method
const foundPrice = price.find((value) => {
    return value > 60000;
});
console.log("Found Price:", foundPrice);
//findIndex method
const foundIndex = price.findIndex((value) => {
    return value > 60000;
});
console.log("Found Index:", foundIndex);
//every method
const allAbove5000 = price.every((value) => {
    return value > 5000;
});
console.log("All prices above 5000:", allAbove5000);   
//some method
const someAbove80000 = price.some((value) => {
    return value > 80000;
}); 
console.log("Some prices above 80000:", someAbove80000);









