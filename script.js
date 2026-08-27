//get the display element
const display = document.getElementById('display');

let currentInput = '0';


//flag to check if the display should be reset
let shouldResetDisplay = false;


//Add number or dot show on display
function appendNumber(number) {
    currentInput += number;
    display.value = currentInput;
}

//Add operator show on display

function appendOperator(operator) {
    currentInput += operator;
    display.value = currentInput;
}


//calculate the result and show on display
function calculate() {
    currentInput = String(eval(currentInput));
    display.value = currentInput;
}



//clear the display
function clearDisplay() {
    currentInput = '0';
    display.value = currentInput;
}


//remove the last character from the display
function deleteNumber() {
    currentInput = currentInput.slice(0, -1);
    display.value = currentInput;
}


