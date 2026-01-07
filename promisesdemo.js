//promises syntax 
const movieratting = new Promise((reslove,reject) => {
    let ratting = 4.5;
    if(ratting > 4){
        reslove("GOOD MOVIE");

    }
    else{
        reject("WASTE OF YOUR TIME");
    }

})
movieratting.then((result) => {
    console.log(result);
}).catch((result) => {
    console.log(result);
});