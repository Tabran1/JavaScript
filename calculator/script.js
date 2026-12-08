const display = document.querySelector('.display-p');
let currentExpression = '';
let isResultShown = false;

function allClear() {
  currentExpression = '';
  display.innerText = '';
  isResultShown = false;
}

function clearEntry() {
  if (isResultShown) {
    allClear();
    return;
  }
  currentExpression = currentExpression.slice(0, -1);
  display.innerText = currentExpression;
}

function displayInput(value) {
  if (value === '=') {
    if (currentExpression === '') return;

    try {
      const sanitized = currentExpression.replace(/[^0-9+\-*/.]/g, '');
      const result = new Function('return ' + sanitized)();

      if (!isFinite(result)) {
        display.innerText = 'Error';
        currentExpression = '';
      } else {
        const formattedResult = Number(result.toFixed(8)).toString();
        display.innerText = formattedResult;
        currentExpression = formattedResult;
      }
      isResultShown = true;
    } catch (error) {
      display.innerText = 'Error';
      currentExpression = '';
      isResultShown = true;
    }
    return;
  }

  if (isResultShown) {
    if (!isNaN(value) || value === '.') {
      currentExpression = '';
    }
    isResultShown = false;
  }

  const operators = ['+', '-', '*', '/'];
  const lastChar = currentExpression.slice(-1);

  if (operators.includes(value)) {
    if (currentExpression === '' && value !== '-') return;
    if (operators.includes(lastChar)) {
      currentExpression = currentExpression.slice(0, -1) + value;
      display.innerText = currentExpression;
      return;
    }
  }

  if (value === '.') {
    const parts = currentExpression.split(/[\+\-\*\/]/);
    const currentNumber = parts[parts.length - 1];
    if (currentNumber.includes('.')) return;
    if (currentNumber === '') currentExpression += '0';
  }

  currentExpression += value;
  display.innerText = currentExpression;
}