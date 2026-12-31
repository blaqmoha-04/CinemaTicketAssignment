
const nameInput = document.getElementById("yourname");
const ageInput = document.getElementById("yourage");
const studentCard = document.getElementById("student");
const calculateBtn = document.getElementById("calculate");
const result = document.getElementById("result");

calculateBtn.addEventListener("click", function () {

    const name = nameInput.value.trim();
    const age = Number(ageInput.value);
    const hasStudentCard = studentCard.checked;

    if (name === "" || age <= 0) {
        result.innerText = "Please enter your name and age.";
        return;
    }

    const normalPrice = 30;
    let discountPercent = 0;

    if (age < 12) {
        discountPercent = 50;
    } else if (age >= 60) {
        discountPercent = 40;
    } else if (hasStudentCard) {
        discountPercent = 20;
    }

    const ticketPrice = normalPrice - normalPrice * (discountPercent / 100);

    result.innerText = `${name}, your ticket is GHS ${ticketPrice.toFixed(2)} after ${discountPercent}% off.`;

});
