let homeEl = document.getElementById("home");
let guestEL = document.getElementById("guest");

let homeScore = 0;
let guestScore = 0;

function add1() {
  homeScore += 1;
  homeEl.textContent = homeScore;
}

function add2() {
  homeScore += 2;
  homeEl.textContent = homeScore;
}

function add3() {
  homeScore += 3;
  homeEl.textContent = homeScore;
}

function addOne() {
  guestScore += 1;
  guestEL.textContent = guestScore;
}

function addTwo() {
  guestScore += 2;
  guestEL.textContent = guestScore;
}

function addThree() {
  guestScore += 3;
  guestEL.textContent = guestScore;
}
