let equation = "";

const display1 = document.querySelector(".display1");
const display2 = document.querySelector(".display2");

function updateDisplay(value) {
  display1.textContent = value;
}

function updateDisplayRes(value) {
  display2.textContent = value;
}

function isOperator(char) {
  return ['+', '−', '×', '÷'].includes(char);
}

function calculateLive() {
  if (!equation) {
    updateDisplayRes("");
    return;
  }

  let sanitizedEquation = equation
    .toString()
    .replace(/×/g, '*')
    .replace(/÷/g, '/')
    .replace(/−/g, '-');

  const lastChar = sanitizedEquation.trim().slice(-1);

  if (isOperator(lastChar) && lastChar !== '-') {
    updateDisplayRes("");
    return;
  }

  if (lastChar === '-') {
    const secondLastChar = sanitizedEquation.trim().slice(-2, -1);

    if (!isNaN(parseInt(secondLastChar)) || secondLastChar === ')') {
      updateDisplayRes("");
      return;
    }
  }

  try {
    let result = eval(sanitizedEquation);

    if (!isFinite(result)) {
      updateDisplayRes("Cannot divide by zero");
      return;
    }

    result = Math.round(result * 1e9) / 1e9;
    updateDisplayRes(result);

  } catch (error) {
    updateDisplayRes("");
  }
}

// Event Listeners
document.querySelectorAll(".button.number-btn").forEach(button => {
  button.addEventListener("click", function (event) {
    let digit = event.target.textContent;
    equation += digit;
    updateDisplay(equation);
    calculateLive();
  });
});

document.querySelectorAll(".button.operator-btn").forEach(button => {
  button.addEventListener("click", function (event) {
    let oper = event.target.textContent;
    let lastChar = equation.slice(-1);

    if (oper === "=") {
      let result = display2.textContent;
      if (result && result !== "Cannot divide by zero") {
        equation = result;
        updateDisplay(equation);
        updateDisplayRes(""); 
      }
    } else if (oper === '(') {
      if (!isNaN(parseInt(lastChar)) || lastChar === ')') {
        equation += '×';
      }
      equation += '(';
      updateDisplay(equation);
      updateDisplayRes("");

    } else if (oper === ')') {
      const openParenCount = (equation.match(/\(/g) || []).length;
      const closeParenCount = (equation.match(/\)/g) || []).length;

      if (openParenCount > closeParenCount && equation !== "" && !['+', '×', '÷'].includes(lastChar)) {
        equation += ')';
        updateDisplay(equation);
        calculateLive(); 
      }
    } else {
      if (oper === '−' && (equation === "" || ['+', '×', '÷', '('].includes(lastChar))) {
        equation += oper;
        updateDisplay(equation);
        updateDisplayRes("");
      }
      else if (equation !== "" && !isOperator(lastChar) && (lastChar !== '.')) {
        if (isOperator(lastChar)) {
          equation = equation.slice(0, -1) + oper;
        } else {
          equation += oper;
        }
        updateDisplay(equation);
        updateDisplayRes("");
      }
    }
  });
});

document.querySelector(".button.clear-btn").addEventListener("click", function () {
  equation = "";
  updateDisplay("");
  updateDisplayRes("");
});

document.querySelector(".button.delete-btn").addEventListener("click", function () {
  equation = equation.slice(0, -1);
  updateDisplay(equation);
  calculateLive();
});