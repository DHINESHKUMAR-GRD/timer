const params = new URLSearchParams(window.location.search);
const minutes = parseInt(params.get("minutes")) || 1;
let totalSeconds = minutes * 60;
let secondsLeft = totalSeconds;

const hex = document.getElementById("hex");
const timeDisplay = document.getElementById("time");
const popup = document.getElementById("done-popup");
const alarmSound = document.getElementById("alarm-sound");
const popupClose = document.getElementById("popup-close");

const circumference = 720; // dasharray length for hex polygon

function updateDisplay() {
  const m = Math.floor(secondsLeft / 60);
  const s = secondsLeft % 60;
  timeDisplay.textContent = `${m}:${s.toString().padStart(2, "0")}`;
  const offset = circumference - (secondsLeft / totalSeconds) * circumference;
  hex.style.strokeDashoffset = offset;
}

updateDisplay();

const interval = setInterval(() => {
  secondsLeft--;
  updateDisplay();
  if (secondsLeft <= 0) {
    clearInterval(interval);
    popup.style.display = "flex";
    alarmSound.play().catch(e => console.warn("Sound play failed:", e));
  }
}, 1000);

popupClose.addEventListener("click", () => {
  popup.style.display = "none";
  alarmSound.pause();
  alarmSound.currentTime = 0;
});
