
const container = document.querySelector("#container")

function createGrid(size){
    container.innerHTML=""


for (let i = 0; i < 16*16; i++){
    const square = document.createElement("div")
    square.classList.add("square")

   
    square.addEventListener("mouseover", () =>{
        square.style.backgroundColor="black"
    })
    container.appendChild(square)
} 

const btn = document.createElement("button")
btn.textContent ="change grid size"
const user = prompt("enter a number of square")

btn.addEventListener("click", function(){
    let userInput = prompt("Enter the number of square per side")
})

    userInput = Number(userInput)
    
    if (userInput > 0 && userInput <= 100) {
        createGrid(userInput)
    }
    else{
        alert("Enter valid Number")
    }
}