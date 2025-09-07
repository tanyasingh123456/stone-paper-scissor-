let button = document.getElementById("btn");
button.addEventListener("click",()=>{
    let random = "#" + Math.floor(Math.random()*16777215).toString(16);
    document.body.style.backgroundColor = random;

});


