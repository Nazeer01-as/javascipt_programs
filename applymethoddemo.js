//apply method
const productinfo = {
    productDetails: function (ratting, price) {
        return this.pid + " " + this.pname + " " + ratting + " " +price;
    }
}


const product = {
    pid: 1001,
    pname: "LG"
}
console.log(productinfo.productDetails.apply(product, [4.5, 45000]));