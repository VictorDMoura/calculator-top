// Variables to store calculator operation
let firstNumber = null;
let operator = null;
let secondNumber = null;
let displayValue = '0';
let shouldResetDisplay = false;

// Basic math operator functions
function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    return a / b;
}

// Operate function that calls the appropriate operator function
function operate(operator, a, b) {
    switch(operator) {
        case '+':
            return add(a, b);
        case '-':
            return subtract(a, b);
        case '*':
            return multiply(a, b);
        case '/':
            return divide(a, b);
        default:
            return null;
    }
}

// Update the display
function updateDisplay() {
    const display = document.querySelector('.display');
    // Round long decimals to prevent overflow
    if (displayValue.includes('.') && displayValue.length > 12) {
        const num = parseFloat(displayValue);
        displayValue = String(Math.round(num * 100000000) / 100000000);
    }
    display.textContent = displayValue;
}

// Handle number input
function inputNumber(digit) {
    if (shouldResetDisplay) {
        displayValue = digit;
        shouldResetDisplay = false;
    } else if (displayValue === '0') {
        displayValue = digit;
    } else {
        displayValue += digit;
    }
    updateDisplay();
}

// Handle operator input
function inputOperator(op) {
    // If an operator was just pressed (display hasn't been reset yet with new number),
    // just change the operator instead of evaluating
    if (shouldResetDisplay && operator !== null) {
        operator = op;
        return;
    }
    
    if (firstNumber === null) {
        firstNumber = parseFloat(displayValue);
    } else if (operator) {
        // If there's already an operator and first number, calculate the result first
        secondNumber = parseFloat(displayValue);
        
        // Handle division by zero in chained operations
        if (operator === '/' && secondNumber === 0) {
            displayValue = "Nice try, but no dividing by zero!";
            firstNumber = null;
            operator = null;
            secondNumber = null;
            updateDisplay();
            shouldResetDisplay = true;
            return;
        }
        
        firstNumber = operate(operator, firstNumber, secondNumber);
        displayValue = String(firstNumber);
        updateDisplay();
    }
    operator = op;
    shouldResetDisplay = true;
}

// Handle equals button
function calculateResult() {
    // Don't evaluate if we don't have all the pieces
    if (firstNumber === null || operator === null || shouldResetDisplay) {
        return;
    }
    
    secondNumber = parseFloat(displayValue);
    
    // Handle division by zero
    if (operator === '/' && secondNumber === 0) {
        displayValue = "Nice try, but no dividing by zero!";
        firstNumber = null;
        operator = null;
        secondNumber = null;
        updateDisplay();
        shouldResetDisplay = true;
        return;
    }
    
    const result = operate(operator, firstNumber, secondNumber);
    displayValue = String(result);
    updateDisplay();
    
    firstNumber = result;
    operator = null;
    secondNumber = null;
    shouldResetDisplay = true;
}

// Clear calculator
function clearCalculator() {
    firstNumber = null;
    operator = null;
    secondNumber = null;
    displayValue = '0';
    shouldResetDisplay = false;
    updateDisplay();
}

// Handle backspace
function handleBackspace() {
    if (shouldResetDisplay) {
        return;
    }
    if (displayValue.length > 1) {
        displayValue = displayValue.slice(0, -1);
    } else {
        displayValue = '0';
    }
    updateDisplay();
}

// Handle decimal input
function inputDecimal() {
    if (shouldResetDisplay) {
        displayValue = '0.';
        shouldResetDisplay = false;
    } else if (!displayValue.includes('.')) {
        displayValue += '.';
    }
    updateDisplay();
}

// Add event listeners when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize display
    displayValue = '0';
    updateDisplay();
    
    // Add event listeners to number buttons
    const numberButtons = document.querySelectorAll('.number');
    numberButtons.forEach(button => {
        button.addEventListener('click', function() {
            inputNumber(this.textContent);
        });
    });
    
    // Add event listener to decimal button
    const decimalButton = document.querySelector('.decimal');
    decimalButton.addEventListener('click', inputDecimal);
    
    // Add event listeners to operator buttons
    const operatorButtons = document.querySelectorAll('.operator');
    operatorButtons.forEach(button => {
        button.addEventListener('click', function() {
            inputOperator(this.textContent);
        });
    });
    
    // Add event listener to equals button
    const equalsButton = document.querySelector('.equals');
    equalsButton.addEventListener('click', calculateResult);
    
    // Add event listener to clear button
    const clearButton = document.querySelector('.clear');
    clearButton.addEventListener('click', clearCalculator);
    
    // Add event listener to backspace button
    const backspaceButton = document.querySelector('.backspace');
    backspaceButton.addEventListener('click', handleBackspace);
    
    // Add keyboard support
    document.addEventListener('keydown', function(e) {
        // Numbers 0-9
        if (e.key >= '0' && e.key <= '9') {
            inputNumber(e.key);
        }
        // Operators
        else if (e.key === '+' || e.key === '-' || e.key === '*' || e.key === '/') {
            inputOperator(e.key);
        }
        // Decimal point
        else if (e.key === '.' || e.key === ',') {
            inputDecimal();
        }
        // Enter or = for equals
        else if (e.key === 'Enter' || e.key === '=') {
            e.preventDefault();
            calculateResult();
        }
        // Backspace or Delete
        else if (e.key === 'Backspace' || e.key === 'Delete') {
            e.preventDefault();
            handleBackspace();
        }
        // Escape for clear
        else if (e.key === 'Escape') {
            clearCalculator();
        }
    });
});

