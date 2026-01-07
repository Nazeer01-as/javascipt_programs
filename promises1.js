const randomgen = new Promise((resolve, reject) => {
    const randomnum = Math.floor(Math.random() * 10);
    if (randomnum > 4){
        resolve("positive");
    }
    else{
        reject("negative");
    }

})
randomgen.then((result) => {
    console.log(result);

}).catch((result) => {
    console.log(result);

})
