let hrs = 0;
let mins = 0;
let secs = 0;
let ms = 0;

let timer = null;
let running = false;
let lapCount = 1;

const hours = document.getElementById("hours");
const minutes = document.getElementById("minutes");
const seconds = document.getElementById("seconds");
const milliseconds = document.getElementById("milliseconds");

const lapList = document.getElementById("lapList");

function updateDisplay(){

    hours.innerText = hrs < 10 ? "0" + hrs : hrs;
    minutes.innerText = mins < 10 ? "0" + mins : mins;
    seconds.innerText = secs < 10 ? "0" + secs : secs;
    milliseconds.innerText = ms < 10 ? "0" + ms : ms;
}

function startWatch(){

    if(!running){

        running = true;

        timer = setInterval(() => {

            ms++;

            if(ms == 100){
                ms = 0;
                secs++;
            }

            if(secs == 60){
                secs = 0;
                mins++;
            }

            if(mins == 60){
                mins = 0;
                hrs++;
            }

            updateDisplay();

        },10);
    }
}

function pauseWatch(){

    clearInterval(timer);
    running = false;
}

function resetWatch(){

    clearInterval(timer);

    running = false;

    hrs = 0;
    mins = 0;
    secs = 0;
    ms = 0;

    lapCount = 1;

    lapList.innerHTML = "";

    updateDisplay();
}

function addLap(){

    if(hrs === 0 && mins === 0 && secs === 0 && ms === 0){
        return;
    }

    const li = document.createElement("li");

    li.innerHTML = `
        <span>Lap ${lapCount}</span>
        <span>${hours.innerText}:${minutes.innerText}:${seconds.innerText}:${milliseconds.innerText}</span>
    `;

    lapList.prepend(li);

    lapCount++;
}

document.getElementById("start").addEventListener("click",startWatch);
document.getElementById("pause").addEventListener("click",pauseWatch);
document.getElementById("reset").addEventListener("click",resetWatch);
document.getElementById("lap").addEventListener("click",addLap);

updateDisplay();