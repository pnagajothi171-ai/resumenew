// Simple Calculator using JavaScript

let num1 = parseFloat(prompt("Enter first number:"));
let operator = prompt("Enter operator (+, -, *, /):");
let num2 = parseFloat(prompt("Enter second number:"));

let result;

switch(operator)
{
    case "+":
        result = num1 + num2;
        break;

    case "-":
        result = num1 - num2;
        break;

    case "*":
        result = num1 * num2;
        break;

    case "/":
        if(num2 != 0)
            result = num1 / num2;
        else
            result = "Division by zero is not possible";
        break;

    default:
        result = "Invalid Operator";
}

alert("Result = " + result);
console.log("Result = " + result);