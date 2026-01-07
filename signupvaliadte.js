// validation logic
function validate() {
  // request data gathering logic
  let uname = document.getElementById("username").value;
  let pwd = document.getElementById("password").value;
  let regex = /[a-z][A-Z]/;
  let mobile = document.getElementById("phone").value;
  let regex1 = /[0-9]/;
  // validation logic
  if (uname == "") {
    alert("please enter username");
    return false;
  }
  if (pwd == "") {
    alert("please enter password");
    return false;
  }
  if (pwd.length <= 8 || pwd.length > 12) {
    alert("password should be minimum 8 characters,maximum 12 characters");
    return false;
  }
  if (!regex.test(pwd)) {
    alert("password should be combination of small and capital letters");
    return false;
  }
  if (mobile == "") {
    alert("please enter mobile number");
    return false;
  }
  if (mobile.length != 10) {
    alert("mobile number should be 10 digits");
    return false;
  }
  if (!regex1.test(mobile)) {
    alert("mobile number should only contain digits");
    return false;
  }
  return true;
}
