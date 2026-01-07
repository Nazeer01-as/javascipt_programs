//assync await
const movieratting = () => {
    return new Promise((reslove,reject) => {
        let ratting = 4.5;
        if(ratting > 4){
            reslove("good movie");
        }
        else{
            reject("average");

        }
    })
}
const result = async() => {
    try{
        const data = await movieratting();
        console.log(data);
    }
    catch(error){
        console.log(error);
    }
}
result();