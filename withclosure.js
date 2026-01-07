//with closure
const counterres = (() => {
    let counter = 0;
    return function() {
        counter += 1;
        return counter;
    }
})();//IIFE(immediate invoking function expression) (OR) Self Invoking Function
console.log(counterres());
console.log(counterres());
console.log(counterres());
