function getGreetingByHour(hour) {
  if (hour < 12) {
    return "Chào buổi sáng!";
  }
  if (hour <= 17) {
    return "Chào buổi chiều!";
  }
  return "Chào buổi tối!";
}

function formatWeekdayVi(date) {
  const weekday = new Intl.DateTimeFormat("vi-VN", { weekday: "long" }).format(date);
  return weekday.charAt(0).toUpperCase() + weekday.slice(1);
}

function createExactDate(day, month, year) {
  const date = new Date(year, month - 1, day);
  date.setFullYear(year);
  const isSameDay =
    date.getFullYear() === year &&
    date.getMonth() === month - 1 &&
    date.getDate() === day;
  return isSameDay ? date : null;
}

function updateGreeting() {
  const greetingEl = document.getElementById("greeting-text");
  const currentHour = new Date().getHours();
  greetingEl.textContent = getGreetingByHour(currentHour);
}

function renderCalendar(day, month, year) {
  const errorEl = document.getElementById("error-message");
  const validDate = createExactDate(day, month, year);

  if (!validDate) {
    errorEl.textContent = "Ngày, tháng hoặc năm không hợp lệ. Vui lòng kiểm tra lại.";
    errorEl.hidden = false;
    return;
  }

  errorEl.textContent = "";
  errorEl.hidden = true;

  document.getElementById("calendar-year").textContent = year;
  document.getElementById("calendar-month").textContent = "Tháng " + month;
  document.getElementById("calendar-day").textContent = day;
  document.getElementById("calendar-weekday").textContent = formatWeekdayVi(validDate);
}

document.addEventListener("DOMContentLoaded", function () {
  const formEl = document.getElementById("calendar-form");
  const dayInput = document.getElementById("day-input");
  const monthInput = document.getElementById("month-input");
  const yearInput = document.getElementById("year-input");

  updateGreeting();
  renderCalendar(
    Number.parseInt(dayInput.value, 10),
    Number.parseInt(monthInput.value, 10),
    Number.parseInt(yearInput.value, 10)
  );

  formEl.addEventListener("submit", function (event) {
    event.preventDefault();

    const day = Number.parseInt(dayInput.value, 10);
    const month = Number.parseInt(monthInput.value, 10);
    const year = Number.parseInt(yearInput.value, 10);

    updateGreeting();
    renderCalendar(day, month, year);
  });
});
