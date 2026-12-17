function getGreetingByHour(hour) {
  if (hour < 12) {
    return "Chào buổi sáng!";
  }
  if (hour <= 17) {
    return "Chào buổi chiều!";
  }
  return "Chào buổi tối!";
}

function toDigitImage(digit) {
  return "images/0" + digit + ".gif";
}

function setDigit(elementId, digit) {
  const imgEl = document.getElementById(elementId);
  if (!imgEl) {
    return;
  }

  const nextDigit = String(digit);
  if (imgEl.dataset.digit === nextDigit) {
    return;
  }

  imgEl.dataset.digit = nextDigit;
  imgEl.src = toDigitImage(digit);
  imgEl.alt = nextDigit;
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
  if (greetingEl) {
    const nextGreeting = getGreetingByHour(hours);
    if (greetingEl.textContent !== nextGreeting) {
      greetingEl.textContent = nextGreeting;
    }
  }
}

document.addEventListener("DOMContentLoaded", function () {
  updateClock();
  const delayToNextSecond = 1000 - new Date().getMilliseconds();
  setTimeout(function () {
    updateClock();
    setInterval(updateClock, 1000);
  }, delayToNextSecond);
});
