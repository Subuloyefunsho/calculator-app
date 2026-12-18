const allBtn = document.querySelectorAll('.calculatorBtn');
const numbers = document.querySelectorAll('.number');
const operandsBtn = document.querySelectorAll('.operands');
const screen = document.querySelector('.calcScreen');
const equalBtn = document.querySelector('.equalTo');
const clearKey = document.querySelector('.clearBtn');

let firstNumber = "";
let secondNumber = "";
let operand = "";
let lastOperand = ""; // variable to store the last operand used
let lastNumber = ""; // variable to store the second Number
let equalBtnCount = 0;
let float = 0


// update the variables
function calculate() {

    allBtn.forEach((item) => {
        item.addEventListener('click', () => {
            const num1 = Number(firstNumber);
            const num2 = Number(secondNumber)
            console.log(firstNumber)
            const value = item.getAttribute('data-text') // value of each button

            // update firstNumber, secondNumber and operand variable based on click action
            if (item.classList.contains('number') || item.classList.contains('.')) {
                equalBtnCount = 0;
                if (operand === "") {
                    if(value === "." && firstNumber.includes(".")) return;
                    if(value === "." && firstNumber === "") firstNumber += "0";
                    firstNumber += value;
                    screen.value = firstNumber;
                } 
                if(operand !== "") {
                    if(value === "." && secondNumber.includes(".")) return;
                    if(value === "." && secondNumber === "") secondNumber += "0";
                    secondNumber += value;
                    screen.value = secondNumber;
                }
            } else if (item.classList.contains('operands')) {
                if (operand === "" && firstNumber != "") {
                    operand = value;
                }else if(operand !== "" && firstNumber !== "" && secondNumber !== ""){
                    operate(num1, operand, num2);
                    operand = value;
                }else if(operand !== "" && secondNumber === ""){
                    return;
                }
            }
        })
        
    });
};

calculate();

// Solve the inputs based on the operand chosen
function operate(num1, operands, num2){
    let result;
    if(operands === "+"){
        result = num1 + num2;
    }else if(operands === "-"){
        result = num1 - num2;
    }else if(operands === "*"){
        result = num1*num2
    }else if(operands === "/"){
        result = num1/num2
    }
    screen.value = Number(result.toFixed(4));
    firstNumber = result;
    secondNumber = "";
    operand = "";
}

function errorMessage(){
    return "error";
}

// repeat calculation when the equal button is pressed repeatedly
function repeatCalc(){
    if(lastNumber === "" || lastOperand === "") return;
    const num1 = Number(firstNumber);
    const num2 = Number(lastNumber);
        operate(num1, lastOperand, num2);
}

// Equal to button click
equalBtn.addEventListener('click', () =>{
    console.log("First:", firstNumber);
    console.log("Operand:", operand);
    console.log("Second:", secondNumber);

    const num1 = Number(firstNumber);
    const num2 = Number(secondNumber);
    equalBtnCount++
    if(equalBtnCount <= 1){
        lastNumber = secondNumber;
        lastOperand = operand;
        if(operand === "/" && num2 === 0){
            screen.value = errorMessage();
        }else{
            operate(num1, operand, num2);
        }
    }else{
        if(screen.value === "error") return;
        repeatCalc();
    }

    
});

function clearAll(){
    clearKey.addEventListener('click', () =>{
        firstNumber = "";
        secondNumber ="";
        screen.value = "";
        equalBtnCount = 0;
        lastOperand = "";
        lastNumber = "";
        operand = ""
    })
}
clearAll()


// ADD FUNCTION
let addNumbers = function(a, b){
    return a+b
}


//function to 