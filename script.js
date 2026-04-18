const timeDisplay = document.getElementById("time-display");
const minutesInput = document.getElementById("minutes-input");
const setBtn = document.getElementById("set-btn");
const startBtn = document.getElementById("start-btn");
const pauseBtn = document.getElementById("pause-btn");
const resetBtn = document.getElementById("reset-btn");
const statusMessage = document.getElementById("status-message");

let defaultMinutes = 25;
let timeLeft = defaultMinutes * 60;
let timer = null;
let isRunning = false;

function updateDisplay() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;

    timeDisplay.textContent =
        `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

function playNotificationSound() {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();

    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(880, audioContext.currentTime);

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    gainNode.gain.setValueAtTime(0.2, audioContext.currentTime);
    oscillator.start();
    oscillator.stop(audioContext.currentTime + 1);
}

function startTimer() {
    if (isRunning) return;

    isRunning = true;
    statusMessage.textContent = "Timer is running... Stay focused.";

    timer = setInterval(() => {
        if (timeLeft > 0) {
            timeLeft--;
            updateDisplay();
        } else {
            clearInterval(timer);
            isRunning = false;
            statusMessage.textContent = "Time is up!";
            playNotificationSound();
            alert("Pomodoro session complete!");
        }
    }, 1000);
}

function pauseTimer() {
    clearInterval(timer);
    isRunning = false;
    statusMessage.textContent = "Timer paused.";
}

function resetTimer() {
    clearInterval(timer);
    isRunning = false;
    timeLeft = defaultMinutes * 60;
    updateDisplay();
    statusMessage.textContent = "Timer reset.";
}

function setCustomTime() {
    const userMinutes = parseInt(minutesInput.value);

    if (isNaN(userMinutes) || userMinutes < 1 || userMinutes > 180) {
        statusMessage.textContent = "Enter a valid time between 1 and 180 minutes.";
        return;
    }

    clearInterval(timer);
    isRunning = false;
    defaultMinutes = userMinutes;
    timeLeft = defaultMinutes * 60;
    updateDisplay();
    statusMessage.textContent = `Custom time set to ${defaultMinutes} minute(s).`;
}

setBtn.addEventListener("click", setCustomTime);
startBtn.addEventListener("click", startTimer);
pauseBtn.addEventListener("click", pauseTimer);
resetBtn.addEventListener("click", resetTimer);

updateDisplay();