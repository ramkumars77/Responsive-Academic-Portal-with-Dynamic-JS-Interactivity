// Simple Filter for Departments
function highlightDept(deptName) {
    const depts = document.querySelectorAll(".dept, .specialty");
    depts.forEach(el => {
        if (el.innerText.includes(deptName)) {
            el.style.backgroundColor = "yellow";
        } else {
            el.style.backgroundColor = "transparent";
        }
    });
}
// Example usage: You could call highlightDept('Cyber Security')