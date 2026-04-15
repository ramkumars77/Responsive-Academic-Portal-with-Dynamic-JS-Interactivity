// Enrollment Interest Alert
document.querySelectorAll("h3").forEach(course => {
    course.style.cursor = "pointer";
    course.addEventListener("click", () => {
        alert("You selected: " + course.innerText + ". Please contact the admission cell for syllabus details.");
    });
});