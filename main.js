const add = function(a,b) {
	return a + b;
};

const subtract = function(a,b) {
	return a - b;
};

const multiply = function(a,b) {
	return a * b;
};

const divide = function(a,b) {
	return a / b;
};

let num1 = [];
let operator = null;
let num2 = [];
let result = [];

document.addEventListener('click', e => { 
    if(e.target.classList.contains('input')) { 
       //console.log(e.target.id);
       newInput = e.target.id;
       evaluateInput(newInput);
    } 
});

function evaluateInput (input) {
    if ((input == 0 || input == 1 || input == 2 || input == 3 || input == 4 || input == 5 || input == 6 || input == 7 || input == 8 || input == 9) && ((operator === null))) {
        num1.push(input);
        console.log(num1);
    updateDisplay();
    } else if ((input == "add" || input == "subtract" || input == "divide" || input == "multiply") && (operator === null)) {
        clearDisplay()
        operator = input;
        console.log(operator);

    } else if ((input == 0 || input == 1 || input == 2 || input == 3 || input == 4 || input == 5 || input == 6 || input == 7 || input == 8 || input == 9) && ((!(num1 === null)) && (!(operator === null)))) {
        num2.push(input);
        console.log(num2);
        updateDisplay();
    
}    else if (input == "equals") {
        clearDisplay();
        operate(num1, operator, num2);
        num1 = [];
        operator = null;
        num2 = [];
    } else if ((!(num1.length === 0) && (!(num2.length === 0)) && (!(operator === null)) && (input == "add" || input == "subtract" || input == "divide" || input == "multiply"))) {
        operate(num1, operator, num2);
        num1 = [result];
        operator = input;
        num2 = [];
    }
}

function updateDisplay () {
    if ((!(num1 === null)) && operator === null && num2.length === 0) {
        document.getElementById("display").textContent = num1.join('');
    } else if (!(num2 === null) && (!(operator === null)) && (!(num1 === null))) {
         document.getElementById("display").textContent = num2.join('');
    }
};

function clearDisplay () {
    document.getElementById("display").textContent = " ";
};

const operate = (input1, op, input2) => {
    convertString1 = +input1.join('');
    convertString2 = +input2.join('');

    if (op === 'add') {
       result = add(convertString1, convertString2);
    } else if (op === 'subtract'){
        result = subtract(convertString1, convertString2);
    } else if (op === 'multiply'){
        result = multiply(convertString1, convertString2);
    } else if (op === 'divide'){
        result = divide(convertString1, convertString2);
    } 
    
    return document.getElementById("display").textContent = result;
};
