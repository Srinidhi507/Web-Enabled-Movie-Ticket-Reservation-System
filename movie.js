const movieCards = document.querySelectorAll(".movie-card");
const movieNameInput = document.getElementById("movieName");
const movieLanguageInput = document.getElementById("movieLanguage");
const ticketCountInput = document.getElementById("ticketCount");
const theatreSelect = document.getElementById("theatreSelect");
const showDateInput = document.getElementById("showDate");
const selectedTimeInput = document.getElementById("selectedTime");
const seatsContainer = document.getElementById("seatsContainer");
const foodInputs = document.querySelectorAll(".food-qty");
const timeButtons = document.querySelectorAll(".time-btn");
const searchInput = document.getElementById("searchInput");

const summaryMovie = document.getElementById("summaryMovie");
const summaryLanguage = document.getElementById("summaryLanguage");
const summaryDate = document.getElementById("summaryDate");
const summaryTime = document.getElementById("summaryTime");
const summaryTheatre = document.getElementById("summaryTheatre");
const summaryTickets = document.getElementById("summaryTickets");
const summarySeats = document.getElementById("summarySeats");
const summaryFood = document.getElementById("summaryFood");
const ticketCost = document.getElementById("ticketCost");
const foodCost = document.getElementById("foodCost");
const feeCost = document.getElementById("feeCost");
const totalCost = document.getElementById("totalCost");
const confirmBookingBtn = document.getElementById("confirmBooking");
const confirmationMessage = document.getElementById("confirmationMessage");
const resetFormBtn = document.getElementById("resetForm");
const proceedToSeatsBtn = document.getElementById("proceedToSeats");
const clearSeatsBtn = document.getElementById("clearSeats");

const TICKET_PRICE = 200;
const CONVENIENCE_FEE = 50;

let selectedSeats = [];
const occupiedSeats = ["A3", "A6", "B4", "C2", "C7", "D5", "E1", "F4"];

function generateSeats() {
  seatsContainer.innerHTML = "";
  const rows = ["A", "B", "C", "D", "E", "F"];

  rows.forEach((row) => {
    for (let i = 1; i <= 8; i++) {
      const seatCode = row + i;
      const seat = document.createElement("div");
      seat.classList.add("seat");
      seat.textContent = seatCode;

      if (occupiedSeats.includes(seatCode)) {
        seat.classList.add("occupied");
      }

      seat.addEventListener("click", () => {
        handleSeatSelection(seat, seatCode);
      });

      seatsContainer.appendChild(seat);
    }
  });
}

function handleSeatSelection(seat, seatCode) {
  const ticketLimit = parseInt(ticketCountInput.value) || 1;

  if (seat.classList.contains("occupied")) {
    return;
  }

  if (seat.classList.contains("selected")) {
    seat.classList.remove("selected");
    selectedSeats = selectedSeats.filter((item) => item !== seatCode);
  } else {
    if (selectedSeats.length >= ticketLimit) {
      alert("You can select seats only equal to the number of tickets.");
      return;
    }

    seat.classList.add("selected");
    selectedSeats.push(seatCode);
  }

  updateSummary();
}

movieCards.forEach((card) => {
  card.addEventListener("click", () => {
    movieCards.forEach((item) => item.classList.remove("active"));
    card.classList.add("active");

    const selectedMovie = card.dataset.movie;
    const selectedLanguage = card.dataset.language;

    movieNameInput.value = selectedMovie;
    movieLanguageInput.value = selectedLanguage;

    updateSummary();
  });
});

timeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    timeButtons.forEach((btn) => btn.classList.remove("active-time"));
    button.classList.add("active-time");
    selectedTimeInput.value = button.textContent.trim();
    updateSummary();
  });
});

ticketCountInput.addEventListener("input", () => {
  const ticketLimit = parseInt(ticketCountInput.value) || 1;

  if (selectedSeats.length > ticketLimit) {
    selectedSeats = [];
    document.querySelectorAll(".seat.selected").forEach((seat) => {
      seat.classList.remove("selected");
    });
    alert("Seat selection reset because ticket count was reduced.");
  }

  updateSummary();
});

theatreSelect.addEventListener("change", updateSummary);
showDateInput.addEventListener("change", updateSummary);

foodInputs.forEach((input) => {
  input.addEventListener("input", updateSummary);
});

function getFoodDetails() {
  let items = [];
  let total = 0;

  foodInputs.forEach((input) => {
    const qty = parseInt(input.value) || 0;
    const price = parseInt(input.dataset.price);
    const name = input.dataset.name;

    if (qty > 0) {
      items.push(`${name} x ${qty}`);
      total += qty * price;
    }
  });

  return {
    text: items.length ? items.join(", ") : "None",
    total
  };
}

function updateSummary() {
  const ticketCount = parseInt(ticketCountInput.value) || 1;
  const foodData = getFoodDetails();

  const ticketTotal = ticketCount * TICKET_PRICE;
  const grandTotal = ticketTotal + foodData.total + CONVENIENCE_FEE;

  summaryMovie.textContent = movieNameInput.value;
  summaryLanguage.textContent = movieLanguageInput.value;
  summaryDate.textContent = showDateInput.value || "-";
  summaryTime.textContent = selectedTimeInput.value;
  summaryTheatre.textContent = theatreSelect.value;
  summaryTickets.textContent = ticketCount;
  summarySeats.textContent = selectedSeats.length ? selectedSeats.join(", ") : "None";
  summaryFood.textContent = foodData.text;

  ticketCost.textContent = ticketTotal;
  foodCost.textContent = foodData.total;
  feeCost.textContent = CONVENIENCE_FEE;
  totalCost.textContent = grandTotal;
}

confirmBookingBtn.addEventListener("click", () => {
  const ticketCount = parseInt(ticketCountInput.value) || 1;
  const date = showDateInput.value;

  if (!date) {
    alert("Please select a show date.");
    return;
  }

  if (selectedSeats.length !== ticketCount) {
    alert("Please select seats equal to the number of tickets.");
    return;
  }

  confirmationMessage.innerHTML = `
    ✅ Booking Confirmed Successfully!<br>
    Movie: <strong>${movieNameInput.value}</strong><br>
    Theatre: <strong>${theatreSelect.value}</strong><br>
    Seats: <strong>${selectedSeats.join(", ")}</strong><br>
    Total Paid: <strong>₹${totalCost.textContent}</strong>
  `;
});

searchInput.addEventListener("input", () => {
  const value = searchInput.value.toLowerCase();

  movieCards.forEach((card) => {
    const movieName = card.dataset.movie.toLowerCase();
    const movieGenre = card.dataset.genre.toLowerCase();
    const movieLanguage = card.dataset.language.toLowerCase();

    if (
      movieName.includes(value) ||
      movieGenre.includes(value) ||
      movieLanguage.includes(value)
    ) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
});

generateSeats();
updateSummary();

// New button event listeners
resetFormBtn.addEventListener("click", () => {
  // Reset form fields
  showDateInput.value = "";
  ticketCountInput.value = 2;
  theatreSelect.selectedIndex = 0;
  selectedSeats = [];
  document.querySelectorAll(".seat.selected").forEach(seat => seat.classList.remove("selected"));
  foodInputs.forEach(input => input.value = 0);
  updateSummary();
  confirmationMessage.innerHTML = "";
});

proceedToSeatsBtn.addEventListener("click", () => {
  // Scroll to seats section
  document.getElementById("booking").scrollIntoView({ behavior: "smooth" });
});

clearSeatsBtn.addEventListener("click", () => {
  selectedSeats = [];
  document.querySelectorAll(".seat.selected").forEach(seat => seat.classList.remove("selected"));
  updateSummary();
});