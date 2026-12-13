const tempInput = document.getElementById("number-input");
const fromUnit = document.getElementById("from-unit");
const toUnit = document.getElementById("to-unit");

const convertBtn = document.getElementById("convert-btn");
const answer = document.getElementById("answer-container");

function updateButtonState() {
    convertBtn.disabled =
        tempInput.value.trim() === "" ||
        fromUnit.value === "" ||
        toUnit.value === "";
}

tempInput.addEventListener("input", updateButtonState);
fromUnit.addEventListener("change", updateButtonState);
toUnit.addEventListener("change", updateButtonState);

updateButtonState();

convertBtn.addEventListener("click", () => {
    if (fromUnit.value === "C") {
        switch (toUnit.value) {
            case "C":
                answer.textContent = "Same Unit Cannot Change.";
                break;

            case "F":
                console.log(Number(tempInput.value) * 1.8 + 32);
                answer.innerHTML = `<p>Celsius to Fahrenheit is: ${Math.round((Number(tempInput.value) * 1.8 + 32) * 1000) / 1000}\u00B0F</p>`;
                break;

            case "K":
                console.log(Number(tempInput.value) + 273.15);
                answer.innerHTML = `<p>Celsius to Kelvin is: ${Math.round((Number(tempInput.value) + 273.15) * 1000) / 1000}K</p>`;
                break;
            default:
                break;
        }
    } else if (fromUnit.value === "F") {
        switch (toUnit.value) {
            case "C":
                console.log((Number(tempInput.value) - 32) * (5 / 9));
                answer.innerHTML = `<p>Fahrenheit to Celsius is: ${Math.round((Number(tempInput.value) - 32) * (5 / 9) * 1000) / 1000}\u00B0C</p>`;
                break;

            case "F":
                answer.textContent = "Same Unit Cannot Change.";
                break;

            case "K":
                console.log((Number(tempInput.value) + 459.67) / 1.8);
                answer.innerHTML = `<p>Fahrenheit to Kelvin is: ${Math.round(((Number(tempInput.value) + 459.67) / 1.8) * 1000) / 1000}K</p>`;
                break;
            default:
                break;
        }
    } else {
        switch (toUnit.value) {
            case "C":
                console.log(Number(tempInput.value) - 273.15);
                answer.innerHTML = `<p>Kelvin to Celsius is: ${Math.round((Number(tempInput.value) - 273.15) * 1000) / 1000}\u00B0C</p>`;
                break;

            case "F":
                console.log((Number(tempInput.value) - 273.15) * 1.8 + 32);
                answer.innerHTML = `<p>Kelvin to Fahrenheit is: ${Math.round(((Number(tempInput.value) - 273.15) * 1.8 + 32) * 1000) / 1000}\u00B0F</p>`;
                break;

            case "K":
                answer.textContent = "Same Unit Cannot Change.";
                break;
            default:
                break;
        }
    }
});
