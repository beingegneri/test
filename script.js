//Function to toggle classes
function toggleClassOnElements(selector, className) {
    document.querySelectorAll(selector).forEach(element => {
        element.classList.toggle(className);
    });
}

//Dark Mode Toggle
document.getElementById("dark-btn").addEventListener("click", () => {
    toggleClassOnElements(".box", "dark");
    document.body.classList.toggle("dark");
})

//Glow Effect Toggle
document.getElementById("glow-btn").addEventListener("click", () => {
    toggleClassOnElements(".box", "glow");
    document.body.classList.toggle("glow");
})

//Spin Animation Toggle
document.getElementById("spin-btn").addEventListener("click", () => {
    toggleClassOnElements(".box", "spin");
});

//Reveal Image -- this is controlling just one class
document.getElementById("reveal-btn").addEventListener("click", () => {
    document.querySelector(".orange").style.opacity = "1";
    document.getElementById("reveal-btn").style.display = "none";
});

//Draggable Function
document.querySelectorAll(".drag").forEach(element => {
    let offsetX, offsetY, isDragging = false;
    element.addEventListener("pointerdown", (event) => {
        isDragging = true;
        offsetX = event.clientX - element.getBoundingClientRect().left;
        offsetY = event.clientY - element.getBoundingClientRect().top;
        element.style.position = "absolute";
        element.style.zIndex = "1000";
    });

    document.addEventListener("pointermove", (event) => {
        if (!isDragging) return;
        element.style.left = `${event.clientX - offsetX}px`;
        element.style.top = `${event.clientY - offsetY}px`;
    });

    document.addEventListener("pointerup", () => {
        isDragging = false;
    });
})