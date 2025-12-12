let gameSeq = [];
let userSeq = [];

let started = false;
let level = 0;
let h2 = document.querySelector("h2");

const btnRed = document.querySelector(".btn_red");
const btnBlue = document.querySelector(".btn_blue");
const btnGreen = document.querySelector(".btn_green");
const btnYellow = document.querySelector(".btn_yellow");

document.addEventListener('keydown', function () {
    if (!started) {
        console.log("game is started");
        started = true;
        levelUp();
    }
});

function btnFlash(btn) {
    btn.classList.add("flash");
    setTimeout(() => {
        btn.classList.remove("flash");
    }, 250);
}

function playSequence() {
    userSeq = [];
    for (let i = 0; i < gameSeq.length; i++) {
        setTimeout(() => {
            const color = gameSeq[i];
            const btn = document.querySelector('.btn_' + color);
            btnFlash(btn);
        }, (i + 1) * 600);
    }
}


function levelUp() {
    level++;
    h2.textContent = `Level ${level}`;
    userSeq = [];
    nextSequence();
}

function nextSequence() {
    const colors = ['red', 'blue', 'green', 'yellow'];
    const rand = Math.floor(Math.random() * colors.length);
    const color = colors[rand];
    gameSeq.push(color);
    
    setTimeout(() => {
        playSequence();
    }, 1000);
}
function checkSequence(currentLevel) {
    if (gameSeq[currentLevel] === userSeq[currentLevel]) {
        if (userSeq.length === gameSeq.length) {
            setTimeout(() => {
                levelUp();
            }, 1000);
        }
    } else {
        h2.textContent = `Game Over! Your level was ${level}. Press any key to restart`;
        started = false;
        gameSeq = [];
        userSeq = [];
        level = 0;
    }
}

btnRed.addEventListener('click', function () {
    if (started) {
        userSeq.push('red');
        btnFlash(btnRed);
        checkSequence(userSeq.length - 1);
    }
});

btnBlue.addEventListener('click', function () {
    if (started) {
        userSeq.push('blue');
        btnFlash(btnBlue);
        checkSequence(userSeq.length - 1);
    }
});

btnGreen.addEventListener('click', function () {
    if (started) {
        userSeq.push('green');
        btnFlash(btnGreen);
        checkSequence(userSeq.length - 1);
    }
});

btnYellow.addEventListener('click', function () {
    if (started) {
        userSeq.push('yellow');
        btnFlash(btnYellow);
        checkSequence(userSeq.length - 1);
    }
});