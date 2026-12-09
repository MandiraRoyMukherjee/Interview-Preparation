let countdown;
let totalSeconds = 0;

function start() {
  console.log("start");
  document.getElementById("hiddentimer").style.display = "block";

  let hours = parseInt(document.getElementById("hours").value) || 0;
  let minutes = parseInt(document.getElementById("minutes").value) || 0;
  let seconds = parseInt(document.getElementById("seconds").value) || 0;

  totalSeconds = hours * 3600 + minutes * 60 + seconds;

  // If no valid time is provided, do nothing
  if (totalSeconds <= 0) {
    alert("Please enter a valid time.");
    return;
  }

  document.getElementById("hiddenText").style.display = "none";

  clearInterval(countdown);
  countdown = setInterval(updateCountdown, 100);
}

function updateCountdown() {
  console.log("update");
  if (totalSeconds <= 0) {
    clearInterval(countdown);
    alert("Time's up!");
    document.getElementById("hiddenText").style.display = "block";
    document.getElementById("hiddentimer").style.display = "none";
    return;
  }
  totalSeconds--;

  let hrs = Math.floor(totalSeconds / 3600);
  let mins = Math.floor((totalSeconds % 3600) / 60);
  let secs = totalSeconds % 60;

  document.getElementById("countdownDisplay").innerText = `${String(
    hrs
  ).padStart(2, "0")}:${String(mins).padStart(2, "0")}:${String(secs).padStart(
    2,
    "0"
  )}`;
}

function reset() {
  console.log("reset");
  clearInterval(countdown);
  totalSeconds = 0;
  document.getElementById("countdownDisplay").innerText = "00:00:00";
  document.getElementById("hours").value = 0;
  document.getElementById("minutes").value = 0;
  document.getElementById("seconds").value = 0;
}
window.start = start;
window.reset = reset;
