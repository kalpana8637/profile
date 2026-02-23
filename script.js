// Dark Mode Toggle
document.getElementById("darkBtn").addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");
});

// Dynamic Year
document.getElementById("year").textContent = new Date().getFullYear();