
let currentInput = '';
let previousInput = '';
let operator = '';

let display = document.querySelector('.display');
let buttons = document.querySelectorAll('.button');

buttons.forEach((button) => {
  button.addEventListener('click', (event) => {
    let value = event.target.innerText;

    if (event.target.classList.contains('number')) {
      handleNumber(value);
    } 
    else if (event.target.classList.contains('operator')) {
      handleOperator(value);
    } 
    else if (event.target.classList.contains('equals')) {
      handleEquals();
    }
  });
});

function handleNumber(num) {
  currentInput += num;
  display.innerText = currentInput;
}

function handleOperator(op) {
  if (op === 'C') {
    currentInput = '';
    previousInput = '';
    operator = '';
    display.innerText = '0';
  } else {
    operator = op;
    previousInput = currentInput;
    currentInput = '';
  }
}

function handleEquals() {
  let prev = parseFloat(previousInput);
  let curr = parseFloat(currentInput);
  let result;
}
  switch (operator) {
    case '+':
      result = prev + cur }
