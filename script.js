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
const worldClockContainer = document.getElementById('world-clock');
const pomodoroTimerElement = document.getElementById('pomodoro-timer');
const startPomodoroButton = document.getElementById('start-pomodoro');
const stopPomodoroButton = document.getElementById('stop-pomodoro');
const resetPomodoroButton = document.getElementById('reset-pomodoro');

let timerInterval;
let timerSeconds = 0;
let stopwatchInterval;
let stopwatchSeconds = 0;
let lapTimes = [];
let pomodoroInterval;
let pomodoroSeconds = 25 * 60;
let pomodoroState = 'work';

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

function updateWorldClock() {
    const cities = [
        { name: 'New York', timeZone: 'America/New_York' },
        { name: 'London', timeZone: 'Europe/London' },
        { name: 'Tokyo', timeZone: 'Asia/Tokyo' },
    ];

    worldClockContainer.innerHTML = '';

    cities.forEach(city => {
        const now = new Date();
        const time = now.toLocaleTimeString('en-US', { timeZone: city.timeZone, hour: '2-digit', minute: '2-digit' });
        const cityElement = document.createElement('div');
        cityElement.classList.add('world-clock-item');
        cityElement.innerHTML = `
            <h3>${city.name}</h3>
            <div class="time">${time}</div>
        `;
        worldClockContainer.appendChild(cityElement);
    });
}

function updatePomodoroTimer() {
    const minutes = String(Math.floor(pomodoroSeconds / 60)).padStart(2, '0');
    const seconds = String(pomodoroSeconds % 60).padStart(2, '0');
    pomodoroTimerElement.textContent = `${minutes}:${seconds}`;
}

function startPomodoro() {
    if (!pomodoroInterval) {
        pomodoroInterval = setInterval(() => {
            pomodoroSeconds--;
            if (pomodoroSeconds < 0) {
                if (pomodoroState === 'work') {
                    pomodoroState = 'break';
                    pomodoroSeconds = 5 * 60;
                    alert('Time for a break!');
                } else {
                    pomodoroState = 'work';
                    pomodoroSeconds = 25 * 60;
                    alert('Time to get back to work!');
                }
            }
            updatePomodoroTimer();
        }, 1000);
    }
}

function stopPomodoro() {
    clearInterval(pomodoroInterval);
    pomodoroInterval = null;
}

function resetPomodoro() {
    stopPomodoro();
    pomodoroSeconds = 25 * 60;
    pomodoroState = 'work';
    updatePomodoroTimer();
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
                const audioContext = new (window.AudioContext || window.webkitAudioContext)();
                const oscillator = audioContext.createOscillator();
                oscillator.type = 'sine';
                oscillator.frequency.setValueAtTime(440, audioContext.currentTime);
                oscillator.connect(audioContext.destination);
                oscillator.start();
                setTimeout(() => {
                    oscillator.stop();
                }, 1000);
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

startPomodoroButton.addEventListener('click', startPomodoro);
stopPomodoroButton.addEventListener('click', stopPomodoro);
resetPomodoroButton.addEventListener('click', resetPomodoro);

setInterval(updateClock, 1000);
setInterval(updateWorldClock, 1000);
updateClock();
updateTimer();
updateStopwatch();
updateWorldClock();
updatePomodoroTimer();
