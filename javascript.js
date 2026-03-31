let  a = document.getElementById("heading");
a.innerHTML="heading changed"

a.classList.add('red');

setTimeout(function() {
 a.innerHTML = "2 seconds have passed."   
}, 2000);