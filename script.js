const timerData = {
  eggs: [
    { label: "Runny yolk (3–6 min)", minutes: 3 },
    { label: "Jammy soft boiled (8 min)", minutes: 8 },
    { label: "Classic hard-boiled (10 min)", minutes: 10 },
    { label: "Very firm (13 min)", minutes: 13 }
  ],
  tea: [
    { label: "Green Tea (2 min)", minutes: 2 },
    { label: "White Tea (3 min)", minutes: 3 },
    { label: "Oolong Tea (3 min)", minutes: 3 },
    { label: "Black Tea (5 min)", minutes: 5 },
    { label: "Herbal Tea (10 min)", minutes: 10 }
  ]
};

const eggContainer = document.getElementById("egg-buttons");
const teaContainer = document.getElementById("tea-buttons");
const customBtn = document.getElementById("custom-btn");

timerData.eggs.forEach(item => {
  const btn = document.createElement("button");
  btn.className = "btn";
  btn.textContent = item.label;
  btn.onclick = () => startTimer(item.minutes);
  eggContainer.appendChild(btn);
});

timerData.tea.forEach(item => {
  const btn = document.createElement("button");
  btn.className = "btn";
  btn.textContent = item.label;
  btn.onclick = () => startTimer(item.minutes);
  teaContainer.appendChild(btn);
});

customBtn.addEventListener("click", () => {
  const val = document.getElementById("custom-minutes").value;
  const minutes = parseInt(val);
  if (!isNaN(minutes) && minutes > 0) {
    startTimer(minutes);
  } else {
    alert("Please enter valid minutes!");
  }
});

function startTimer(minutes) {
  window.location.href = `timer.html?minutes=${minutes}`;
}
