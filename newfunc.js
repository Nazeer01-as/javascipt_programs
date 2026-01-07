//rest parameters
const demo  = (a, b, ... c) => {
    console.log( a);
    console.log( b);
    console.log( c); // c is an array of remaining parameters
}
demo(10,20,30,40,50); //extra parameters will be ignored

//default parameters
const addNumbers = (a = 10, b) => {
    console.log( a + b);
}
addNumbers( 30); // b will be undefined