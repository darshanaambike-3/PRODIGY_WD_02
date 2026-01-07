let startTime;
let elapsedTime = 0;
let timerInterval;
let running = false;

function timeToString(time) {
    let diffInHrs = time / 3600000;
    let hh = Math.floor(diffInHrs);

    let diffInMin = (diffInHrs - hh) * 60;
    let mm = Math.floor(diffInMin);

    let diffInSec = (diffInMin - mm) * 60;
    let ss = Math.floor(diffInSec);

    let diffInMs = (diffInSec - ss) * 100;
    let ms = Math.floor(diffInMs);

    let formattedMM = mm.toString().padStart(2, "0");
    let formattedSS = ss.toString().padStart(2, "0");
    let formattedMS = ms.toString().padStart(2, "0");
    let formattedHH = hh.toString().padStart(2, "0");

    return `${formattedHH}:${formattedMM}:${formattedSS}.${formattedMS}`;
}

function print(txt) {
    document.getElementById("display").innerHTML = txt;
}

function startPause() {
    if (!running) {
        startTime = Date.now() - elapsedTime;
        timerInterval = setInterval(function printTime() {
            elapsedTime = Date.now() - startTime;
            print(timeToString(elapsedTime));
        }, 10);
        showButton("PAUSE");
        document.getElementById("lapBtn").disabled = false;
        running = true;
    } else {
        clearInterval(timerInterval);
        showButton("START");
        running = false;
    }
}

function reset() {
    clearInterval(timerInterval);
    print("00:00:00.00");
    elapsedTime = 0;
    showButton("START");
    document.getElementById("lapsList").innerHTML = "";
    document.getElementById("lapBtn").disabled = true;
    running = false;
}

function recordLap() {
    let lapTime = timeToString(elapsedTime);
    let li = document.createElement("li");
    li.innerHTML = `<span>Lap ${document.getElementById("lapsList").childElementCount + 1}</span> <span>${lapTime}</span>`;
    document.getElementById("lapsList").prepend(li);
}

function showButton(buttonKey) {
    const btn = document.getElementById("startPauseBtn");
    btn.innerHTML = buttonKey === "START" ? "Start" : "Pause";
    btn.style.backgroundColor = buttonKey === "START" ? "#2ecc71" : "#f1c40f";
}