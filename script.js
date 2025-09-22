let display = document.getElementById('display');
let currentInput = '';

function appendNumber(num) {
    currentInput += num;
    display.value = currentInput;
}

function appendOperator(op) {
    currentInput += op;
    display.value = currentInput;
}

function appendDecimal(dec) {
    if (!currentInput.includes(dec)) {
        currentInput += dec;
        display.value = currentInput;
    }
}

function clearDisplay() {
    currentInput = '';
    display.value = '';
}

function square() {
  if (currentInput === '') return;
  const num = parseFloat(currentInput);
  const result = num * num; // x*x operation
  currentInput = result.toString();
  document.getElementById('display').value = currentInput;
}
function squarq1() {
  if (currentInput === '') return;
  const num = parseFloat(currentInput);
  const result = num * num *num; // x*x*x operation
  currentInput = result.toString();
  document.getElementById('display').value = currentInput;
}

function calculateResult() {
    try {
        currentInput = eval(currentInput).toString();
        display.value = currentInput;
    } catch (e) {
        display.value = 'Error';
        currentInput = '';
    }
}