let clockDigitalElement = document.querySelector(".digital");
let pointerSecondsElement = document.querySelector(".p_s");
let pointerMinutesElement = document.querySelector(".p_m");
let pointerHoursElement = document.querySelector(".p_h");

function updateClock() {
  let now = new Date();
  let seconds = now.getSeconds();
  let minutes = now.getMinutes();
  let hours = now.getHours();

  clockDigitalElement.innerHTML = `
  ${String(hours).padStart(2, "0")}:${String(
    minutes
  ).padStart(2, "0")}:${String(seconds).padStart(2, "0")}
  `;

  let secondsDeg = ((360 / 60) * seconds) - 90;
  let minutesDeg = ((360 / 60) * minutes) - 90;
  let hoursDeg = ((360 / 12) * hours) - 90;

  pointerSecondsElement.style.transform = `rotate(${secondsDeg}deg)`;
  pointerMinutesElement.style.transform = `rotate(${minutesDeg}deg)`;
  pointerHoursElement.style.transform = `rotate(${hoursDeg}deg)`;
}

setInterval(updateClock, 1000);
updateClock();
