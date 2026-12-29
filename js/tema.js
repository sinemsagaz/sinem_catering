document.addEventListener("DOMContentLoaded", function () {

    const buton = document.getElementById("temaButonu");

    if (localStorage.getItem("tema") === "koyu") {
        document.body.classList.add("koyu-tema");
        buton.innerHTML = "☀️";
    }

    buton.addEventListener("click", function () {

        document.body.classList.toggle("koyu-tema");

        if (document.body.classList.contains("koyu-tema")) {
            localStorage.setItem("tema", "koyu");
            buton.innerHTML = "☀️";
        } else {
            localStorage.setItem("tema", "acik");
            buton.innerHTML = "🌙";
        }

    });

});