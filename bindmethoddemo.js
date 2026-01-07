//bind method
const empinfo = {
    empid: 2001,
    empname: "vijay",
    empDetails: function () {
        return this.empid +" " + this.empname;
    }
}

const employee = {
    empid: 3001,
    empname: "ajay"
}
let res = empinfo.empDetails.bind(employee);
console.log(res());