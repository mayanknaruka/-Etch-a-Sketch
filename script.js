const btn = document.createElement("button")
btn.textContent ="change grid size"
const user = prompt("enter a number of square")



const container = document.querySelector("#container")

for (let i = 0; i < 16*16; i++){
    const square = document.createElement("div")
    square.classList.add("square")

   
    square.addEventListener("mouseover", () =>{
        square.style.backgroundColor="black"
    })
    container.appendChild(square)
} 


