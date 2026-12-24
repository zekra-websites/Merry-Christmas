function showPage(id) {
    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    document.getElementById(id).classList.add("active");
}

function openGift() {
    showPage("letter");
}

function lightTree() {
    document.getElementById("treeImage")
        .classList.add("lit");

    setTimeout(function() {
        showPage("end");
    }, 2500);
}

const snow = document.getElementById("snow");

for (let i = 0; i < 55; i++) {
    const flake = document.createElement("span");

    flake.className = "flake";
    flake.textContent = "❄";

    flake.style.left = Math.random() * 100 + "%";
    flake.style.fontSize = 8 + Math.random() * 15 + "px";
    flake.style.animationDuration = 4 + Math.random() * 7 + "s";
    flake.style.animationDelay = -Math.random() * 10 + "s";

    snow.appendChild(flake);
}
