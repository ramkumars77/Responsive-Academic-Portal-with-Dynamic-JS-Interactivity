// Highlights the current page in the navigation bar
document.addEventListener("DOMContentLoaded", () => {
    const currentPath = window.location.pathname.split("/").pop();
    const navLinks = document.querySelectorAll("a");
    
    navLinks.forEach(link => {
        if (link.getAttribute("href") === currentPath) {
            link.style.color = "gold";
            link.style.fontWeight = "bold";
            link.style.textDecoration = "underline";
        }
    });
});