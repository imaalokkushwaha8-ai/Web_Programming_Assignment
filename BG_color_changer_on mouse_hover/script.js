
// Select all color boxes
let colours = document.querySelectorAll(".colours div");

// Select body
let body = document.querySelector("body");

// Mouseover event
colours.forEach(function(color) {

    color.addEventListener("mouseover", function() {

        // Change entire screen background
        body.style.backgroundColor = color.className;

        // Change all color boxes to the same color
        colours.forEach(function(box) {
            box.style.backgroundColor = color.className;
            box.style.color = "white";
        });

    });

});

// Mouseleave event
document.querySelector(".colours").addEventListener("mouseleave", function() {

    // Return screen to white
    body.style.backgroundColor = "white";

    // Return all boxes to white
    colours.forEach(function(box) {
        box.style.backgroundColor = "white";
        box.style.color = "black";
    });

});
