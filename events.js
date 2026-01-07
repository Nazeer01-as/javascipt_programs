//event logic

let btnvalue = document.getElementById("demo");
let h2 = document.getElementById("info").value;
let uname = docum
function first() {
    alert("hi");
    };
function second() {
    alert("hello");
}
const overlogic = () =>{
    infoValue.style.color = "blue";
}
const outLogic = () => {
    infoValue.style.color = ""
}
//btnvalue.onclick = first();
//btnvalue.onclick = second(); //overrides the first function

//about addEventListener method
btnvalue.addEventListener("click", first);
btnvalue.addEventListener("click", second);
infoValue.addEventListener("mouseover",overlogic);
infoValue.addEventListener("mouseout",outLogic)

