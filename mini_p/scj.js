const buttons = document.querySelectorAll(".like-btn");

buttons.forEach(btn => {
    btn.addEventListener("click", () => {
        if (btn.innerText === "❤️ Like") {
            btn.innerText = "💖 Liked";
            btn.style.background = "green";
        } else {
            btn.innerText = "❤️ Like";
            btn.style.background = "#ff4d6d";
        }
    });
});