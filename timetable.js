// Highlight Today's Schedule
document.addEventListener("DOMContentLoaded", () => {
    const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    const today = days[new Date().getDay()];
    const rows = document.querySelectorAll("tr");

    rows.forEach(row => {
        if (row.innerText.includes(today)) {
            row.style.backgroundColor = "#e1f5fe"; // Light blue highlight
        }
    });
});