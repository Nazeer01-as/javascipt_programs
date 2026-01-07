//promises chaining
const cleanroom = () => {
    return new Promise((reslove,reject) =>{
        reslove("room is cleaned");
    });
}
const removegarbage = (message) => {
    return new Promise((reslove,reject) => {
        reslove(message + "garbage removed");
    });
}
const winicecream = (message) =>{
    return new Promise((reslove,reject) =>{
        reslove(message + "ice cream won");
    });
}
//cleanroom().then((result) => {
  //  return removegarbage(result + "=>");
//}).then((result) => {
  //  return winicecream(result + "=>");
//}).then((result) => {
  //  console.log("finished:" + result);
//}).catch((error) => {
  //  console.log("error:" + error);
//});

//execute all promises at a time
Promise.all([cleanroom(), removegarbage("start:"), winicecream("start:")]).then((message) => {
    console.log("all tasks are completed");
})