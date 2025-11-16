let currentInput = '';
let previousInput = '';
let currentOperator = '';
let result = '';
let key = '';


function getNumbers(number) {
    currentInput += number;
    document.getElementById('calc-display').value = `${previousInput} ${currentOperator} ${currentInput}`;
}

function addOperator(operator) {
    if (currentInput === '') {
        return;
    }
    if (currentInput !== '') {
        calculate();
    }
    currentOperator = operator;
    previousInput = currentInput;
    currentInput = '';
    document.getElementById('calc-display').value = `${previousInput} ${currentOperator}`;
}

function calculate() {

    if (currentInput === '' || previousInput === '') {
        return;
    }

    if (currentOperator === '+') {
        result = Number(previousInput) + Number(currentInput);
    } else if (currentOperator === '-') {
        result = Number(previousInput) - Number(currentInput);
    } else if (currentOperator === 'x') {
        result = Number(previousInput) * Number(currentInput);
    } else if (currentOperator === '/') {
        result = Number(previousInput) / Number(currentInput);
    }
    currentInput = result;
    previousInput = '';
    currentOperator = '';
    document.getElementById('calc-display').value = `${currentInput}`;
}

function clearDisplay() {
    currentInput = '';
    previousInput = '';
    currentOperator = '';
    result = '';
    document.getElementById('calc-display').value = '';
}

function getNumbersOnKlick(event) {
    if (!isNaN()) {

    }
}


