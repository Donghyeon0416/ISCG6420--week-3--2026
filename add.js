////// JavaScript Calculator exercise //////

// Add click event listeners to each of the calculator operation buttons,
// and add a function to the events.

// Save reference to the calculator input/output fields

// Calculator operator functions. Each function will read the values from
// the user input, convert the values to numbers, apply an operation to
// the numbers, and store the output value in the result field.

document.getElementById("btnAdd").addEventListener("click", add);
document.getElementById("btnSubtract").addEventListener("click", subtract);
document.getElementById("btnMultiply").addEventListener("click",multiply );
document.getElementById("btnDivide").addEventListener ("click", divide);

// Save reference to the calculator input/output fields
const calcField1 = document.getElementById("calcNum1");
const calcField2 = document.getElementById("calcNum2");
const calcResult = document.getElementById("calcResult");

// Calculator operator functions. Each function will read the values from 
// the user input, convert the values to numbers, apply an operation to
// the numbers, and store the output value in the result field.

function add() {
    calcResult.innerHTML = Number(calcField1.value) + Number(calcField2.value);
}
function subtract() { 
    calcResult.innerHTML = Number(calcField1.value) - Number(calcField2.value);
}
function multiply() {
    calcResult.innerHTML = Number(calcField1.value) * Number(calcField2.value);
}
function divide() {
    calcResult.innerHTML = Number(calcField1.value) / Number(calcField2.value);
}    

// Add click event listeners to each of the calculator operation buttons,
// and add a function to the events.
document.getElementById("btnAdd").addEventListener("click", add);
document.getElementById("btnSubtract").addEventListener("click", subtract);
document.getElementById("btnMultiply").addEventListener("click", multiply);
document.getElementById("btnDivide").addEventListener ("click", divide);