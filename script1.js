let password="priyanka";
let pass=prompt("enter your password");
while (pass!= password){
    pass=prompt("you enter wrong password");
}
function showMessage(){
 alert("hello its me!");
}
function darkMode(){
document.body.classList.toggle("dark");
}
let text="Frontend Developer Fresher";
let i=0;
function typeEffect(){
    if(i<text.length){
        document.getElementById("typing").innerHTML += text.charAt(i);
        i++;
        setTimeout(typeEffect, 100);
    }
}
typeEffect();