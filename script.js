
const nameInput = document.getElementById("yourname");
const ageInput = document.getElementById("yourage");
const studentCard = document.getElementById("student");
const calculateBtn = document.getElementById("calculate");
const result = document.getElementById("result");

calculateBtn.addEventListener("click", function () {

    const name = nameInput.value.trim();
    const age = Number(ageInput.value);
    const hasStudentCard = studentCard.checked;

    if (name === "" || ageInput.value === "") {
        alert("Please enter your name and age!");
        return;
    }

    let ticketPrice = 30;

    if (age < 12 || age >= 60) {
        ticketPrice = ticketPrice / 2;
    }

    else if (hasStudentCard) {
        ticketPrice = ticketPrice - 5;
    }

    result.innerText = `Hello ${name}, your ticket price is GHS ${ticketPrice}.`;

});
