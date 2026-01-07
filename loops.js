//for loop
for ( i = 0; i < 10; i++) {
    console.log(i);
}
//while loop
let j = 0;
while (j <= 10) {
    console.log(j);
    j++;
}
//do while loop
let k = 0;
do {
    console.log(k);
    k++;
} while (k < 10);
//ESX new loops
//for of loop
//for in loop
//this two loops are used to work with iterables(strings,array,objects)

//for of loop
let pname = ["LG", "SAMSUNG", "REALME", "MOTO", "OPPO"];
for (let names in pname)  {
    console.log(pname[names]);
}
//for in loop 
let pname1 = ["LG", "SAMSUNG", "REALME", "MOTO", "OPPO"];
for (let names in pname1)  {
    console.log(pname1);
}
