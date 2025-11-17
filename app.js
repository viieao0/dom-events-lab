

let currentInput = '';
let previousInput = '';
let operator = '';

/*Cached Element References */
const display = document.querySelector('.display');
const buttons = document.querySelectorAll('.button');


buttons.forEach((button) => {
  button.addEventListener('click', (event) => {
    const value = event.target.innerText;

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

/* Functions -*/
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
  const prev = parseFloat(previousInput);
  const curr = parseFloat(currentInput);
  let result;

  switch (operator) {
    case '+':
      result = prev + curr;
      break;
    case '-':
      result = prev - curr;
      break;
    case '*':
      result = prev * curr;
      break;
    case '/':
      result = prev / curr;
      break;
    default:
      return;
  }
 // back to yout exp
  display.innerText = result;
  currentInput = result.toString();
  previousInput = '';
  operator = '';
}
