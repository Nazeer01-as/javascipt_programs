//callback with ananomus function
let prices = [20000, 40000, 60000, 80000];
const newprices = prices.map((val) => {
    return val-5000;
});
console.log(newprices);

//callback with named function
function sample() {
    console.log("hi");
}
function demo(callback) {
    return callback;
}
demo(sample());


