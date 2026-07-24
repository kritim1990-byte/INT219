// Parent container
const container = document.getElementById("container");

// Event Delegation
container.addEventListener("click", function(event) {
debugger;
    // Check if clicked element is a button
    if (event.target.tagName === "BUTTON") {
        console.log(event.target.innerText + " clicked");
        alert(event.target.innerText + " clicked");
    }
});

// Add dynamic buttons
document.getElementById("addBtn").addEventListener("click", function() {

    const newButton = document.createElement("button");

    newButton.innerText = "New Button";

    container.appendChild(newButton);
});