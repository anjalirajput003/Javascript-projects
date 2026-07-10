const counter = document.getElementById("counter");
const incBtn = document.getElementById("inc");
const decBtn = document.getElementById("dec");
const resetBtn = document.getElementById("reset");
const body = document.querySelector("body");
const dblIncBtn = document.getElementById("dblInc");

let counterVariable = 0;

function increment() {
  if (counterVariable < 30) {
    counterVariable += 1;
    counter.innerText = counterVariable;
  }
}

dblIncBtn.addEventListener("click", () => {
  counterVariable = counterVariable + 2;
  counter.innerText = counterVariable;
});

incBtn.addEventListener("click", increment);

decBtn.addEventListener("click", () => {
  if (counterVariable > 0) {
    counterVariable -= 1;
    counter.innerText = counterVariable;
  }
});

resetBtn.addEventListener("click", () => {
  counterVariable = 0;
  counter.innerText = counterVariable;
});
