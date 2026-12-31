
const nameInput = document.getElementById("name-input");
const marksInput = document.getElementById("marks-input");
const addBtn = document.getElementById("add-btn");
const errorMessage = document.getElementById("message");
const studentList = document.getElementById("marks-obtained");
const summary = document.getElementById("summary");

// Initialize counters
let totalStudents = 2;
let failedStudents = 1;

// Function to update summary
function updateSummary() {
    summary.textContent = "Total Students: " + totalStudents + " | Failed Students: " + failedStudents;
}

// Set initial colors for existing students
studentList.children[0].classList.add("pass");
studentList.children[1].classList.add("fail");

// Display initial summary
updateSummary();

// Add student result
addBtn.addEventListener("click", function() {

    const text = nameInput.value.trim();
    const mark = marksInput.value.trim();

    // Validate name
    if (text === "") {
        errorMessage.textContent = "Please enter a name.";
        return;
    }

    // Validate marks
    const score = Number(mark);

    if (mark === "" || isNaN(score) || score < 0 || score > 100) {
        errorMessage.textContent =
            "Marks must be a number from 0 to 100.";
        return;
    }

    errorMessage.textContent = "";

    // Create list item
    const createdList = document.createElement("li");

    // Check pass or fail
    if (score < 40) {
        createdList.textContent = text + ": " + score + " (Fail)";
        createdList.classList.add("fail");
        failedStudents++;
    }
    else {
        createdList.textContent = text + ": " + score + " (Pass)";
        createdList.classList.add("pass");
    }

    // Add student to list
    studentList.appendChild(createdList);

    // Increase total students
    totalStudents++;

    // Update summary
    updateSummary();

    document.getElementById("marks-form").reset();
});
