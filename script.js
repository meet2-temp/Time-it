const clockElement = document.getElementById('clock');
const timerElement = document.getElementById('timer');
const startTimerButton = document.getElementById('start-timer');
const stopTimerButton = document.getElementById('stop-timer');
const resetTimerButton = document.getElementById('reset-timer');
const stopwatchElement = document.getElementById('stopwatch');
const startStopwatchButton = document.getElementById('start-stopwatch');
const stopStopwatchButton = document.getElementById('stop-stopwatch');
const resetStopwatchButton = document.getElementById('reset-stopwatch');
const lapStopwatchButton = document.getElementById('lap-stopwatch');
const lapTimesElement = document.getElementById('lap-times');
const alarmTimeInput = document.getElementById('alarm-time');
const setAlarmButton = document.getElementById('set-alarm');
const themeSwitcher = document.getElementById('theme-switcher');

let timerInterval;
let timerSeconds = 0;
let stopwatchInterval;
let stopwatchSeconds = 0;
let lapTimes = [];

function updateClock() {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    clockElement.textContent = `${hours}:${minutes}:${seconds}`;
}

function updateTimer() {
    const hours = String(Math.floor(timerSeconds / 3600)).padStart(2, '0');
    const minutes = String(Math.floor((timerSeconds % 3600) / 60)).padStart(2, '0');
    const seconds = String(timerSeconds % 60).padStart(2, '0');
    timerElement.textContent = `${hours}:${minutes}:${seconds}`;
}

function updateStopwatch() {
    const hours = String(Math.floor(stopwatchSeconds / 3600)).padStart(2, '0');
    const minutes = String(Math.floor((stopwatchSeconds % 3600) / 60)).padStart(2, '0');
    const seconds = String(stopwatchSeconds % 60).padStart(2, '0');
    stopwatchElement.textContent = `${hours}:${minutes}:${seconds}`;
}

function recordLap() {
    const lapTime = stopwatchElement.textContent;
    lapTimes.push(lapTime);
    const lapItem = document.createElement('li');
    lapItem.textContent = `Lap ${lapTimes.length}: ${lapTime}`;
    lapTimesElement.appendChild(lapItem);
}

startTimerButton.addEventListener('click', () => {
    if (!timerInterval) {
        timerInterval = setInterval(() => {
            timerSeconds++;
            updateTimer();
        }, 1000);
    }
});

stopTimerButton.addEventListener('click', () => {
    clearInterval(timerInterval);
    timerInterval = null;
});

resetTimerButton.addEventListener('click', () => {
    clearInterval(timerInterval);
    timerInterval = null;
    timerSeconds = 0;
    updateTimer();
});

startStopwatchButton.addEventListener('click', () => {
    if (!stopwatchInterval) {
        stopwatchInterval = setInterval(() => {
            stopwatchSeconds++;
            updateStopwatch();
        }, 1000);
    }
});

stopStopwatchButton.addEventListener('click', () => {
    clearInterval(stopwatchInterval);
    stopwatchInterval = null;
});

resetStopwatchButton.addEventListener('click', () => {
    clearInterval(stopwatchInterval);
    stopwatchInterval = null;
    stopwatchSeconds = 0;
    updateStopwatch();
    lapTimes = [];
    lapTimesElement.innerHTML = '';
});

lapStopwatchButton.addEventListener('click', () => {
    if (stopwatchInterval) {
        recordLap();
    }
});

setAlarmButton.addEventListener('click', () => {
    const alarmTime = alarmTimeInput.value;
    if (alarmTime) {
        const now = new Date();
        const alarm = new Date(now.toDateString() + ' ' + alarmTime);
        const timeToAlarm = alarm.getTime() - now.getTime();
        if (timeToAlarm > 0) {
            setTimeout(() => {
                alert('Alarm!');
            }, timeToAlarm);
        } else {
            alert('Please set a future time for the alarm.');
        }
    }
});

themeSwitcher.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    if (document.body.classList.contains('dark-mode')) {
        themeSwitcher.textContent = '☀️';
    } else {
        themeSwitcher.textContent = '🌙';
    }
});

setInterval(updateClock, 1000);
updateClock();
updateTimer();
updateStopwatch();
