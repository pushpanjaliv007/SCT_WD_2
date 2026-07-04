var calculation = "";

var showingResult = false;
var fromPercent = false;
var percentMode = null; // "simple" | "operator" - tracks which percent case we're in

const historyLine = document.getElementById("history-line");
const currentNumber = document.getElementById("current-number");

function showError(message) {
  var popup = document.createElement("div");
  popup.textContent = message || "error";
  popup.style.cssText =
    "position:fixed; top:20px;left:50%;transform:translateX(-50%);background-color:#f1544f;color:white;padding:10px 20px;border-radius:8px;font-size:18px;z-index:9999;";
  document.body.appendChild(popup);
  setTimeout(function () {
    document.body.removeChild(popup);
  }, 1000);
}

function updateScreen() {
  if (document.activeElement && document.activeElement.tagName === "BUTTON") {
    document.activeElement.blur();
  }

  if (calculation === "") {
    currentNumber.textContent = "0";
  } else {
    currentNumber.textContent = calculation;
  }

  var len = currentNumber.textContent.length;
  if (len > 15) {
    currentNumber.style.fontSize = "1rem";
  } else if (len > 10) {
    currentNumber.style.fontSize = "1.5rem";
  } else if (len > 7) {
    currentNumber.style.fontSize = "2rem";
  } else {
    currentNumber.style.fontSize = "2.8rem";
  }

  currentNumber.scrollLeft = currentNumber.scrollWidth;
}

function numberPressed(num) {
  if (showingResult) {
    showingResult = false;

    if (fromPercent && percentMode === "simple") {
      // e.g. "50%" then typing a digit starts a new "50% * ..." chain
      var originalNumber = parseFloat(calculation) * 100;
      historyLine.textContent = originalNumber + " % * ";
      calculation = calculation + " * ";
      fromPercent = false;
      percentMode = null;
    } else if (fromPercent && percentMode === "operator") {
      // e.g. "5 + 50%" already a valid expression - just keep building on it
      historyLine.textContent = "";
      fromPercent = false;
      percentMode = null;
    } else {
      historyLine.textContent = " ";
      calculation = " ";
    }
  }

  var lastOperator = -1;
  for (var i = calculation.length - 1; i >= 0; i--) {
    if (
      calculation[i] === "+" ||
      calculation[i] === "-" ||
      calculation[i] === "*" ||
      calculation[i] === "/"
    ) {
      lastOperator = i;
      break;
    }
  }
  var currentPart = calculation.slice(lastOperator + 1);
  var digitsOnly = currentPart.replace(/[^0-9]/g, "");
  if (digitsOnly.length >= 15 && num !== ".") {
    showError("Cannot enter more than 15 digits");
    return;
  }
  if (num === "." && currentPart.includes(".")) return;

  calculation = calculation + num;
  updateScreen();
}

function operatorPressed(op) {
  if (calculation === "") {
    if (op === "-") {
      // allow starting a calculation with a negative number, e.g. "-5 + 3"
      calculation = "-";
      updateScreen();
    }
    return;
  }

  showingResult = false;
  fromPercent = false;

  var lastChar = calculation[calculation.length - 1];
  // if(lastChar === '+' || lastChar === '-' || lastChar === '*' || lastChar === "/"){
  //     calculation = calculation.slice(0,-1);

  // }
  if (lastChar === " ") {
    calculation = calculation.slice(0, -3);
  }
  calculation = calculation + " " + op + " ";
  updateScreen();
}

function percentPressed() {
  if (calculation === "") return;

  var lastChar = calculation[calculation.length - 1];

  if (
    lastChar === "+" ||
    lastChar === "-" ||
    lastChar === "*" ||
    lastChar === "/" ||
    lastChar === " "
  ) {
    showError("error");
    return;
  }
  var lastOperator = -1;
  for (var i = calculation.length - 1; i >= 1; i--) {
    if (
      calculation[i] === "+" ||
      calculation[i] === "-" ||
      calculation[i] === "*" ||
      calculation[i] === "/"
    ) {
      lastOperator = i;
      break;
    }
  }
  if (lastOperator === -1) {
    var num = parseFloat(calculation);
    var result = num / 100;

    historyLine.textContent = num + " % ";
    calculation = String(result);
    percentMode = "simple";
  } else {
    var leftNum = parseFloat(calculation.slice(0, lastOperator).trim());
    var rightNum = parseFloat(calculation.slice(lastOperator + 1).trim());
    var percentValue = leftNum * (rightNum / 100);
    calculation =
      calculation.slice(0, lastOperator + 1) + " " + String(percentValue);
    historyLine.textContent =
      calculation.slice(0, lastOperator + 1) + " " + rightNum + "%";
    percentMode = "operator";
  }
  showingResult = true;
  fromPercent = true;
  updateScreen();
}
function equalsPressed() {
  if (calculation === "") return;

  try {
    const expression = calculation;
    var answer = eval(calculation);

    if (!isFinite(answer)) {
      currentNumber.textContent = "error";
      calculation = "";
      return;
    }
    answer = parseFloat(answer.toFixed(10));

    if (fromPercent && percentMode === "simple") {
      var originalNumber = parseFloat(calculation.split("*")[0]) * 100;
      historyLine.textContent =
        originalNumber + "% * " + calculation.split(" * ")[1] + " =";
    } else if (fromPercent && percentMode === "operator") {
      // historyLine already holds a correct "5 + 50%" style string
      historyLine.textContent = historyLine.textContent + " =";
    } else {
      historyLine.textContent = calculation + " =";
    }

    calculation = String(answer);
    showingResult = true;
    fromPercent = false;
    percentMode = null;
    updateScreen();
  } catch (e) {
    currentNumber.textContent = "error";
    calculation = "";
  }
}

function deletePressed() {
  if (calculation === "") return;
  showingResult = false;
  fromPercent = false;
  percentMode = null;

  if (calculation[calculation.length - 1] === " ") {
    calculation = calculation.slice(0, -3);
  } else {
    calculation = calculation.slice(0, -1);
  }
  updateScreen();
}

function ClearPressed() {
  calculation = "";
  showingResult = false;
  fromPercent = false;
  percentMode = null;
  historyLine.textContent = "";
  currentNumber.textContent = "0";
}

document.addEventListener("keydown", function (e) {
  var key = e.key;

  if (key >= "0" && key <= "9") {
    e.preventDefault();
    numberPressed(key);
  } else if (key === ".") {
    e.preventDefault();
    numberPressed(".");
  } else if (key === "+" || key === "-" || key === "*" || key === "/") {
    e.preventDefault();
    operatorPressed(key);
  } else if (key === "%") {
    e.preventDefault();
    percentPressed();
  } else if (key === "=" || key === "Enter") {
    e.preventDefault();
    equalsPressed();
  } else if (key === "Backspace") {
    e.preventDefault();
    deletePressed();
  } else if (key === "Escape" || key === "Delete") {
    e.preventDefault();
    ClearPressed();
  }
});