const display = document.querySelector("#display");
const expression = document.querySelector("#expression");
const keypad = document.querySelector(".keypad");

let currentInput = "0";
let previousInput = null;
let operator = null;
let resetInput = false;

const operatorSymbols = {
	add: "+",
	subtract: "−",
	multiply: "×",
	divide: "÷"
};

function showDisplay() {
	display.textContent = currentInput;
}

function formatNumber(number) {
	if (!Number.isFinite(number)) return "Error";
	return Number(number.toPrecision(12)).toString();
}

function enterNumber(number) {
	if (currentInput === "Error" || resetInput) {
		currentInput = number;
		resetInput = false;
	} else if (currentInput === "0") {
		currentInput = number;
	} else {
		currentInput += number;
	}
	showDisplay();
}

function enterDecimal() {
	if (currentInput === "Error" || resetInput) {
		currentInput = "0.";
		resetInput = false;
	} else if (!currentInput.includes(".")) {
		currentInput += ".";
	}
	showDisplay();
}

function calculate(left, right, operation) {
	if (operation === "add") return left + right;
	if (operation === "subtract") return left - right;
	if (operation === "multiply") return left * right;
	if (operation === "divide") return left / right;
	return right;
}

function chooseOperator(nextOperator) {
	if (currentInput === "Error") clearCalculator();

	if (operator && !resetInput) {
		getResult();
	}

	previousInput = Number(currentInput);
	operator = nextOperator;
	resetInput = true;
	expression.textContent = formatNumber(previousInput) + " " + operatorSymbols[operator];
}

function getResult() {
	if (!operator || previousInput === null || currentInput === "Error") return;

	const rightInput = Number(currentInput);
	const fullExpression = formatNumber(previousInput) + " " + operatorSymbols[operator] + " " + formatNumber(rightInput) + " =";

	if (operator === "divide" && rightInput === 0) {
		currentInput = "Error";
		expression.textContent = "Cannot divide by zero";
	} else {
		currentInput = formatNumber(calculate(previousInput, rightInput, operator));
		expression.textContent = fullExpression;
	}

	previousInput = null;
	operator = null;
	resetInput = true;
	showDisplay();
}

function changeSign() {
	if (currentInput === "Error") return;
	currentInput = formatNumber(Number(currentInput) * -1);
	showDisplay();
}

function enterPercent() {
	if (currentInput === "Error") return;
	currentInput = formatNumber(Number(currentInput) / 100);
	showDisplay();
}

function deleteLastDigit() {
	if (currentInput === "Error") {
		clearCalculator();
		return;
	}
	if (resetInput) return;

	currentInput = currentInput.length > 1 ? currentInput.slice(0, -1) : "0";
	if (currentInput === "-" || currentInput === "") currentInput = "0";
	showDisplay();
}

function clearCalculator() {
	currentInput = "0";
	previousInput = null;
	operator = null;
	resetInput = false;
	expression.innerHTML = "&nbsp;";
	showDisplay();
}

function handleAction(action) {
	if (action in operatorSymbols) chooseOperator(action);
	else if (action === "decimal") enterDecimal();
	else if (action === "equals") getResult();
	else if (action === "sign") changeSign();
	else if (action === "percent") enterPercent();
	else if (action === "backspace") deleteLastDigit();
	else if (action === "clear") clearCalculator();
}

keypad.addEventListener("click", function (event) {
	const button = event.target.closest("button");
	if (!button) return;

	if (button.dataset.number !== undefined) enterNumber(button.dataset.number);
	else handleAction(button.dataset.action);
});

document.addEventListener("keydown", function (event) {
	if (/^[0-9]$/.test(event.key)) enterNumber(event.key);
	else if (event.key === ".") enterDecimal();
	else if (event.key === "+") handleAction("add");
	else if (event.key === "-") handleAction("subtract");
	else if (event.key === "*") handleAction("multiply");
	else if (event.key === "/") handleAction("divide");
	else if (event.key === "%") handleAction("percent");
	else if (event.key === "Enter" || event.key === "=") handleAction("equals");
	else if (event.key === "Backspace") handleAction("backspace");
	else if (event.key === "Escape") handleAction("clear");
	else return;

	event.preventDefault();
});
