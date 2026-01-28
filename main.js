equations = [
  { id: 1, op: "*", value: 0.1 },
  { id: 2, op: "/", value: 0.001 },
  { id: 3, op: "^", value: 1.011 },
  { id: 4, op: "+", value: 505 },
  { id: 5, op: "-", value: 202 },
  { id: 6, op: "*", value: 2 },
  { id: 7, op: "/", value: 234 },
  { id: 8, op: "^", value: 1.5 },
  { id: 9, op: "+", value: 1000 },
  { id: 10, op: "-", value: 500 },
  { id: 11, op: "*", value: 3 },
  { id: 12, op: "/", value: 100 },
  { id: 13, op: "^", value: 2 },
  { id: 14, op: "+", value: 10000 },
  { id: 15, op: "-", value: 2500 },
  { id: 16, op: "*", value: 4 },
  { id: 17, op: "/", value: 200 },
  { id: 18, op: "^", value: 1.314 },
  { id: 19, op: "+", value: 5000 },
  { id: 20, op: "-", value: 0.02 },
  { id: 21, op: "^", value: 1.02 },
  { id: 22, op: "*", value: 0.5 },
  { id: 23, op: "/", value: 0.25 },
  { id: 24, op: "+", value: 0.75 },
  { id: 25, op: "+", value: 12 },
  { id: 26, op: "-", value: 3.5 },
  { id: 27, op: "*", value: 1.2 },
  { id: 28, op: "/", value: 4 },
  { id: 29, op: "^", value: 1.1 },
  { id: 30, op: "+", value: 250 },
  { id: 31, op: "-", value: 75 },
  { id: 32, op: "*", value: 0.8 },
  { id: 33, op: "/", value: 2.5 },
  { id: 34, op: "^", value: 1.03 },
  { id: 35, op: "+", value: 0.5 },
  { id: 36, op: "-", value: 0.25 },
  { id: 37, op: "*", value: 5 },
  { id: 38, op: "/", value: 10 },
  { id: 39, op: "^", value: 0.89 },
  { id: 40, op: "+", value: 33 },
  { id: 41, op: "-", value: 11 },
  { id: 42, op: "*", value: 1.5 },
  { id: 43, op: "/", value: 3 },
  { id: 44, op: "^", value: 1.2 },
  { id: 45, op: "+", value: 420 },
  { id: 46, op: "-", value: 120 },
  { id: 47, op: "*", value: 0.6 },
  { id: 48, op: "/", value: 6 },
  { id: 49, op: "^", value: 1.01 },
  { id: 50, op: "+", value: 7 },
  { id: 51, op: "-", value: 2 },
  { id: 52, op: "*", value: 3.3 },
  { id: 53, op: "/", value: 1.1 },
  { id: 54, op: "^", value: 0.666 },
  { id: 55, op: "+", value: 900 },
  { id: 56, op: "-", value: 450 },
  { id: 57, op: "*", value: 0.75 },
  { id: 58, op: "/", value: 12 },
  { id: 59, op: "^", value: 1.04 },
  { id: 60, op: "+", value: 18 },
  { id: 61, op: "-", value: 9 },
  { id: 62, op: "*", value: 2.2 },
  { id: 63, op: "/", value: 8 },
  { id: 64, op: "^", value: 1.27 },
  { id: 65, op: "+", value: 1500 },
  { id: 66, op: "-", value: 300 },
  { id: 67, op: "*", value: 0.4 },
  { id: 68, op: "/", value: 5 },
  { id: 69, op: "^", value: 1.015 },
  { id: 70, op: "+", value: 2.5 },
  { id: 71, op: "-", value: 1.1 },
  { id: 72, op: "*", value: 4 },
  { id: 73, op: "/", value: 0.5 },
  { id: 74, op: "^", value: 1.3 },
  { id: 75, op: "+", value: 44.2 },
  { id: 76, op: "-", value: 13.7 },
  { id: 77, op: "*", value: 1.75 },
  { id: 78, op: "/", value: 7.2 },
  { id: 79, op: "^", value: 1.08 },
  { id: 80, op: "+", value: 602 },
  { id: 81, op: "-", value: 214 },
  { id: 82, op: "*", value: 0.92 },
  { id: 83, op: "/", value: 15 },
  { id: 84, op: "^", value: 0.95 },
  { id: 85, op: "+", value: 3.14 },
  { id: 86, op: "-", value: 0.87 },
  { id: 87, op: "*", value: 6.5 },
  { id: 88, op: "/", value: 9 },
  { id: 89, op: "^", value: 1.18 },
  { id: 90, op: "+", value: 2750 },
  { id: 91, op: "-", value: 1330 },
  { id: 92, op: "*", value: 0.33 },
  { id: 93, op: "/", value: 22 },
  { id: 94, op: "^", value: 1.012 },
  { id: 95, op: "+", value: 0.9 },
  { id: 96, op: "-", value: 0.44 },
  { id: 97, op: "*", value: 8 },
  { id: 98, op: "/", value: 0.8 },
  { id: 99, op: "^", value: 1.00001 },
  { id: 100, op: "+", value: 66 },
  { id: 101, op: "^", value: 0.01 },
  { id: 102, op: "^", value: 0.05 },
];

function trackTime() {
  if (timerRunning) return;
  timerRunning = true;
  let remaining = 30;

  time = setInterval(() => {
    remaining--; // interval = 30-- each second

    updateTimerDisplay(remaining);

    if (remaining <= 0) {
      endGame();
    }
  }, 1000);
}

function updateTimerDisplay(remaining) {
  const timerDisplay = document.querySelector("#timer");
  timerDisplay.textContent = `Time remaining: ${remaining} seconds`;
}

function endGame() {
  timerRunning = false;
  clearInterval(time);
  //clear and stop everything
}

function randomNumber() {
  return Math.floor(Math.random() * 49) + 2; // 2–50
}

function applyEquation(number, equation) {
  if (equation.op === "*") {
    return number * equation.value;
  } else if (equation.op === "/") {
    return number / equation.value;
  } else if (equation.op === "+") {
    return number + equation.value;
  } else if (equation.op === "-") {
    return number - equation.value;
  } else if (equation.op === "^") {
    return Math.pow(number, equation.value);
  } else {
    return number;
  }
}
function displayValue(value) {
  const valueDisplay = document.querySelector("#value");
  valueDisplay.textContent = `Current Value: ${value}`; //value is a placeholder for currentvalue
}

function displayEquations(equations) {
  const equationDisplay = document.querySelector("#equation");
  equationDisplay.innerHTML = "";

  const eq1 = equations[Math.floor(Math.random() * equations.length)];
  const eq2 = equations[Math.floor(Math.random() * equations.length)];
  const eq3 = equations[Math.floor(Math.random() * equations.length)];

  equationDisplay.insertAdjacentHTML(
    "beforeend",
    `<button class="eq-btn" id="${eq1.id}">
        ${eq1.op} ${eq1.value}
      </button>
      <button class="eq-btn" id="${eq2.id}">
        ${eq2.op} ${eq2.value}
      </button>
      <button class="eq-btn" id="${eq3.id}">
        ${eq3.op} ${eq3.value}
      </button>
    `,
  );
  const buttons = equationDisplay.querySelectorAll(".eq-btn");
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = Number(btn.id);
      const chosenEq = equations.find((eq) => eq.id === id);
      currentValue = applyEquation(currentValue, chosenEq);
      displayValue(currentValue);
      displayEquations(equations);
    });
  });
}

let currentValue = randomNumber();
displayValue(currentValue);
displayEquations(equations);
trackTime();
