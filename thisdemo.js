//this keyword importance
const empinfo = {
  fname: "nazeer",
  lname: "shaik",
  fullname: function () {
    return this.fname + " " + this.lname;
  },
};
console.log(empinfo.fullname());

