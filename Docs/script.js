function login(){

let username=document.getElementById("username").value;
let password=document.getElementById("password").value;

if(username==="admin" && password==="1234")
{
document.getElementById("loginPage").style.display="none";
document.getElementById("welcomePage").style.display="block";
}
else
{
document.getElementById("error").innerText="Invalid username or password";
}

}

function logout(){

document.getElementById("welcomePage").style.display="none";
document.getElementById("loginPage").style.display="block";

}