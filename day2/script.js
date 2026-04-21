let countEl = document.getElementById("count");

let increaseBtn = document.getElementById("increase");
let decreaseBtn = document.getElementById("decrease");
let resetBtn = document.getElementById("reset");

let count = 0;

increaseBtn.addEventListener("click", function () {
    count = count + 1;
    countEl.textContent = count;
});

decreaseBtn.addEventListener("click", function () {
    count = count - 1;
    countEl.textContent = count;
});

resetBtn.addEventListener("click", function () {
    count = 0;
    countEl.textContent = count;
});
