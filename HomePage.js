// Dynamic Greeting for PDKVCET Home
window.onload = () => {
    const hours = new Date().getHours();
    const welcomeText = document.querySelector("h2");
    let greeting = "Welcome";

    if (hours < 12) greeting = "Good Morning";
    else if (hours < 17) greeting = "Good Afternoon";
    else greeting = "Good Evening";

    if (welcomeText) {
        welcomeText.innerText = `${greeting}! Welcome to PDKVCET`;
    }
};