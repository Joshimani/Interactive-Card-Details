// Select inputs
const cardNameInput = document.getElementById("card-name-input");
const cardNumberInput = document.getElementById("card-number-input");
const monthInput = document.getElementById("month-date");
const yearInput = document.getElementById("year-date");
const cvcInput = document.getElementById("cvc-input");

// Select display areas
const cardNameDisplay = document.querySelector(".name-on-display h3");
const cardNumberDisplay = document.querySelector(".card-number-on-display");
const cardDateDisplay = document.querySelector(".card-date");
const cvcDisplay = document.querySelector(".cvc");

// Select the button
const submitBtn = document.querySelector(".submit-btn");

// CARDHOLDER NAME
cardNameInput.addEventListener("input", () => {
  cardNameDisplay.textContent = cardNameInput.value || "Jane Appleseed";
});

// CARD NUMBER
cardNumberInput.addEventListener("input", () => {
  let formattedNumber = cardNumberInput.value
    .replace(/\D/g, "") // remove non-numeric
    .replace(/(.{4})/g, "$1 ") // add spaces every 4 digits
    .trim();
  cardNumberDisplay.textContent = formattedNumber || "0000 0000 0000 0000";
});

// EXPIRY DATE
function updateDate() {
  const month = monthInput.value.padStart(2, "0");
  const year = yearInput.value.padStart(2, "0");
  cardDateDisplay.textContent = month && year ? `${month}/${year}` : "00/00";
}

monthInput.addEventListener("input", updateDate);
yearInput.addEventListener("input", updateDate);

// CVC
cvcInput.addEventListener("input", () => {
  cvcDisplay.textContent = cvcInput.value || "000";
});

submitBtn.addEventListener("click", (e) => {
  e.preventDefault();

  if (
    !cardNameInput.value ||
    !cardNumberInput.value ||
    !monthInput.value ||
    !yearInput.value ||
    !cvcInput.value
  ) {
    alert("Please fill in all fields correctly.");
  } else {
    alert("Card details submitted successfully!");
  }
});
