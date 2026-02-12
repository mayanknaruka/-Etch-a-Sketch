const container = document.querySelector("#container");
const resizeBtn = document.querySelector("#resizeBtn");

function createGrid(size) {
    container.innerHTML = ""; // clear old grid

    const squareSize = 640 / size; // keep total size same

    for (let i = 0; i < size * size; i++) {
        const square = document.createElement("div");
        square.classList.add("square");

        square.style.width = `${squareSize}px`;
        square.style.height = `${squareSize}px`;

        square.addEventListener("mouseover", () => {
            square.style.backgroundColor = "black";
        });

        container.appendChild(square);
    }
}

// Button click event
resizeBtn.addEventListener("click", () => {
    let userInput = prompt("Enter number of squares per side (max 100):");
    userInput = Number(userInput);

    if (userInput > 0 && userInput <= 100) {
        createGrid(userInput);
    } else {
        alert("Please enter a valid number between 1 and 100.");
    }
});

// Default grid
createGrid(16);