//request data gathering logic
let btn = document.getElementById("demo");
let clickres = document.getElementById("sample");
let triggerres = document.getElementById("simple");

//business logic
let clickcount = 0;
let triggercount = 0;
btn.addEventListener("click", () => {
    clickcount++;
    clickeres.innerHTML = `clicked ${clickcount}`;
});



