
// Select the Login button and Form
let loginBtn = document.getElementById("loginBtn");
let form = document.querySelector("form");

// Create a background overlay dynamically
let overlay = document.createElement("div");
overlay.className = "popup-overlay";

// Add the overlay to the webpage
document.body.appendChild(overlay);


// Open Popup when Login button is clicked
loginBtn.addEventListener("click", function() {

    form.style.display = "block";
    overlay.style.display = "block";

});


// Close Popup when clicking outside the form
overlay.addEventListener("click", function() {

    form.style.display = "none";
    overlay.style.display = "none";

});


// Prevent closing when clicking inside the form
form.addEventListener("click", function(event) {

    event.stopPropagation();

});


// Close Popup when submitting the form
form.addEventListener("submit", function(event) {

    event.preventDefault();

    form.style.display = "none";
    overlay.style.display = "none";

});
