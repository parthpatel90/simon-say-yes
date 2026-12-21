let gameseq = [];
let userseq = [];

let buttons = ["g", "r", "y", "b"];

let started = false;
let level = 0;

let h2 = document.querySelector("h2");

document.addEventListener("keypress", () => {
  if (started == false) {
    console.log("Game Started");
    started = true;
    levelUp();
  }
});

function gameFlash(btn) {
  btn.classList.add("flash");
  setTimeout(() => {
    btn.classList.remove("flash");
  }, 100);
}

function userFlash(btn) {
  btn.classList.add("userFlash");
  setTimeout(() => {
    btn.classList.remove("userFlash");
  }, 100);
}

function levelUp() {
  userseq = [];
  level++;
  h2.innerText = `Level ${level}`;
  let rendomIdx = Math.floor(Math.random() * 3);
  let rendomColor = buttons[rendomIdx];
  let randomButton = document.querySelector(`.${rendomColor}`);
  gameseq.push(rendomColor);
  gameFlash(randomButton);
}

function checkAns(index) {
  if (userseq[index] === gameseq[index]) {
    if (userseq.length === gameseq.length) {
      setTimeout(levelUp, 1000);
    }
  } else {
    h2.innerHTML = `Game Over! Your score was <b>${level} Press any key to start`;
    document.querySelector("body").style.backgroundColor = "red";
    setTimeout(() => {
      document.querySelector("body").style.backgroundColor = "white";
    }, 150);
    reset();
  }
}

function buttonPress() {
  let btn = this;
  userFlash(btn);
  userColor = btn.getAttribute("id");
  userseq.push(userColor);
  checkAns(userseq.length - 1);
}

let allButton = document.querySelectorAll(".btn");

for (btn of allButton) {
  btn.addEventListener("click", buttonPress);
}

function reset() {
  started = false;
  gameseq = [];
  userseq = [];
  level = 0;
}
