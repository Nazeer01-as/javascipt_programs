//call method
const studentinfo = {
    studentDetails: function (age, qualification) {
        return this.fname + " " + this.lname + " " + age + " " + qualification;
    }
}


const student = {
    fname: "nazeer",
    lname: "shaik"
}

console.log(studentinfo.studentDetails.call(student, 24, "B.Tech"));