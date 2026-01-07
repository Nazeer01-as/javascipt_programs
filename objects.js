//objects in javascript
const movieInfo = {
    title : "OG",
    actor : "PAWAN KALYAN",
    director : "SUJEETH",
};
//to get specific property
console.log(movieInfo.director); 
//another way to access property
console.log(movieInfo['actor']);
for (let info in movieInfo) {
    console.log(movieInfo[info]);
}
//object.keys() method
Object.keys(movieInfo).forEach((key) => {
    console.log(key);
});
//object.values() method
Object.values(movieInfo).forEach((value) => {
    console.log(value);
});
//object.entries() method
Object.entries(movieInfo).forEach(([key, value]) => {
    console.log(key + " : " + value);
});

//nested object
//creating array in an objects and creating objects inside array

const myObject = {
    name: "John",
    age: 30,
    cars : [
        {name: "Ford", models: ["Fiesta", "Focus", "Mustang"]},
        {name: "BMW", models: ["320", "X3", "X5"]},
        {name: "Fiat", models: ["500", "Panda"]}
    ]
};          
console.log(myObject.cars[0].models);

//cart object
const cartItems = {
    items: [
        {id : 1,name: "Drone", price: 50000},
        {id : 2,name: "AC", price: 25000},
    ],
    shipadd: {
        city: "HYD",
        state: "TS",
        pincode: 500081
    }
    
};
