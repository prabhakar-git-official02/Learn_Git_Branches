
const button = document.getElementById("btn");

const para = document.getElementById("p");

button.addEventListener("click" , function () {
    if(para.style.display === "block"){
        return para.style.display = "none"
    } else {
        return para.style.display = "block"
    }
})