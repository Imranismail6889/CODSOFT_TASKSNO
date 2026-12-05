const resultDisplay = document.querySelector('#result');
const expressionDisplay = document.querySelector('#expression');
const keypad = document.querySelector('.keypad');

let current = '0';
let storedValue = null;
let pendingOperator = null;
let replaceCurrent = false;
let lastOperation = null;

const operatorFunctions = {
  '+': (a, b) => a + b,
  '−': (a, b) => a - b,
  '×': (a, b) => a * b,
  '÷': (a, b) => b === 0 ? null : a / b,
};

function formatNumber(value) {
  if (!Number.isFinite(value)) return 'Error';
  const rounded = Number.parseFloat(value.toPrecision(11));
  return String(Object.is(rounded, -0) ? 0 : rounded);
}

function render() {
  resultDisplay.textContent = current;
  resultDisplay.classList.toggle('is-error', current === 'Error');
  expressionDisplay.textContent = pendingOperator && storedValue !== null
    ? `${formatNumber(storedValue)} ${pendingOperator}`
    : (lastOperation ?? '\u00a0');
  keypad.querySelectorAll('[data-operator]').forEach((button) => {
    button.classList.toggle('is-selected', button.dataset.operator === pendingOperator);
  });
}

function reset() {
  current = '0';
  storedValue = null;
  pendingOperator = null;
  replaceCurrent = false;
  lastOperation = null;
  render();
}

function showError() {
  current = 'Error';
  storedValue = null;
  pendingOperator = null;
  replaceCurrent = true;
  lastOperation = null;
  render();
}

function enterDigit(digit) {
  if (current === 'Error' || replaceCurrent) {
    current = digit;
    replaceCurrent = false;
    lastOperation = null;
  } else if (current.replace('-', '').replace('.', '').length < 12) {
    current = current === '0' ? digit : current + digit;
  }
  render();
}

function enterDecimal() {
  if (current === 'Error' || replaceCurrent) {
    current = '0.';
    replaceCurrent = false;
    lastOperation = null;
  } else if (!current.includes('.')) {
    current += '.';
  }
  render();
}

function calculate(a, operator, b) {
  const result = operatorFunctions[operator]?.(a, b);
  return result === null || !Number.isFinite(result) ? null : result;
}

function chooseOperator(operator) {
  if (current === 'Error') reset();
  const value = Number(current);
  if (pendingOperator && !replaceCurrent) {
    const result = calculate(storedValue, pendingOperator, value);
    if (result === null) return showError();
    current = formatNumber(result);
    storedValue = result;
  } else {
    storedValue = value;
  }
  pendingOperator = operator;
  replaceCurrent = true;
  lastOperation = null;
  render();
}

function equals() {
  if (current === 'Error') return reset();
  let operator = pendingOperator;
  let first = storedValue;
  let second = Number(current);
  if (!operator && lastOperation) {
    ({ operator, second } = lastOperation);
    first = Number(current);
  }
  if (!operator || first === null || first === undefined) return;
  const value = calculate(first, operator, second);
  if (value === null) return showError();
  current = formatNumber(value);
  lastOperation = { operator, second };
  expressionDisplay.textContent = `${formatNumber(first)} ${operator} ${formatNumber(second)} =`;
  storedValue = null;
  pendingOperator = null;
  replaceCurrent = true;
  render();
}

function runAction(action) {
  if (action === 'clear') return reset();
  if (action === 'equals') return equals();
  if (current === 'Error') return reset();
  if (action === 'decimal') return enterDecimal();
  if (action === 'sign') {
    if (current !== '0') current = current.startsWith('-') ? current.slice(1) : `-${current}`;
  } else if (action === 'percent') {
    current = formatNumber(Number(current) / 100);
    replaceCurrent = true;
  } else if (action === 'delete' && !replaceCurrent) {
    current = current.length <= 1 || (current.length === 2 && current.startsWith('-')) ? '0' : current.slice(0, -1);
  }
  render();
}

keypad.addEventListener('click', (event) => {
  const button = event.target.closest('button');
  if (!button) return;
  if (button.dataset.digit !== undefined) enterDigit(button.dataset.digit);
  else if (button.dataset.operator) chooseOperator(button.dataset.operator);
  else runAction(button.dataset.action);
});

document.addEventListener('keydown', (event) => {
  if (/^[0-9]$/.test(event.key)) enterDigit(event.key);
  else if (event.key === '.') enterDecimal();
  else if (event.key === '+') chooseOperator('+');
  else if (event.key === '-') chooseOperator('−');
  else if (event.key === '*') chooseOperator('×');
  else if (event.key === '/') { event.preventDefault(); chooseOperator('÷'); }
  else if (event.key === 'Enter' || event.key === '=') { event.preventDefault(); equals(); }
  else if (event.key === 'Backspace') runAction('delete');
  else if (event.key === 'Escape' || event.key === 'Delete') reset();
  else if (event.key === '%') runAction('percent');
});

render();

