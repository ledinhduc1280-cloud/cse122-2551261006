function getGreetingByHour(hour) {
  if (hour < 12) {
    return "Chào buổi sáng";
  }
  if (hour <= 17) {
    return "Chào buổi chiều";
  }
  return "Chào buổi tối";
}

function toDigitImage(digit) {
  return "images/0" + digit + ".gif";
}

function setDigit(elementId, digit) {
  const imgEl = document.getElementById(elementId);
  imgEl.src = toDigitImage(digit);
  imgEl.alt = String(digit);
}

function updateClock() {
  const now = new Date();
  const hours = now.getHours();
  const minutes = now.getMinutes();
  const seconds = now.getSeconds();

  setDigit("hour-tens", Math.floor(hours / 10));
  setDigit("hour-ones", hours % 10);
  setDigit("min-tens", Math.floor(minutes / 10));
  setDigit("min-ones", minutes % 10);
  setDigit("sec-tens", Math.floor(seconds / 10));
  setDigit("sec-ones", seconds % 10);

  const greetingEl = document.getElementById("clock-greeting");
  greetingEl.textContent = getGreetingByHour(hours);
}

document.addEventListener("DOMContentLoaded", function () {
  updateClock();
  setInterval(updateClock, 1000);
});
