const textarea = document.getElementById("text");
const counter = document.getElementById("char-count");
const MAX = 100;

textarea.addEventListener("input", () => {
    const length = textarea.value.length;

    counter.textContent = `${length} / ${MAX}`;

    if (length > MAX) {
    counter.style.color = "red";
    } else {
    counter.style.color = "black";
    }
});