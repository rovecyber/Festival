// Închide meniul mobil după selectarea unei secțiuni.
const meniu = document.getElementById("meniuFestival");
meniu.querySelectorAll(".nav-link").forEach(function (link) {
    link.addEventListener("click", function () {
        if (meniu.classList.contains("show")) {
            bootstrap.Collapse.getOrCreateInstance(meniu, { toggle: false }).hide();
        }
    });
});
