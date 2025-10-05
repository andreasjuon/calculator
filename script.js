// operator dictionary
const operators = {
    "+": (a, b) => a + b,
    "-": (a, b) => a - b,
    "*": (a, b) => a * b,
    "/": (a, b) => a / b,
}

// set up strings to capture the numbers and operator
let num_a = "";
let num_b = "";
let operator = "";

// select variables for operation
const interface = document.querySelector("#interface")
const screen = document.querySelector("#screen");
const screenText = screen.querySelector("p");

// observe events
let result = 0;
let numOp = 0;
interface.addEventListener("click", (event) => {
// CASE 1: ENTERING FIRST NUMBER (ONLY FOR FIRST OPERATION; afterwards num_a is always result from previous operation and cannot be changed)
  if (numOp === 0 && operator === "" && event.target.classList.contains("number")) {
    num_a = num_a + event.target.innerText;//string addition
    screenText.textContent = num_a;
  }
// CASE 2: ENTERING OPERATOR (ONLY VALID AFTER ENTERING NUMBER)
  else if (num_a !== "" & event.target.classList.contains("operator")) {
    if (num_b === "") {// first operator
      operator = operators[event.target.innerText];
      screenText.textContent = event.target.innerText;
    }
    if (num_b !== "") {// chained operator; triggers result computation and then refreshes the operator
      if (operator == "(a, b) => a / b" && num_b === "0"){//zero division
                result = "MACH MI NED KIRRE BITTE!!!!";
            }
      else{//valid operaton with two numbers
          result = operator(Number(num_a), Number(num_b));
          result = Math.round(result * 1000) / 1000
          numOp = numOp + 1;
      }
      screenText.textContent = result;//display result
      num_a = result;//the result becomes the new first number, enabling the user to continue operations
      num_b = "";//second number becomes empty, dito
      operator = operators[event.target.innerText];//the new operator is now taken over, enabling the computation to continue
      screenText.textContent = screenText.textContent + event.target.innerText;
    }
  }
// CASE 3: ENTERING SECOND NUMBER (ONLY VALID AFTER ENTERING OPERATOR)
  else if (operator !== "" && event.target.classList.contains("number")) {
    num_b = num_b + event.target.innerText;//string addition
    screenText.textContent = screenText.textContent + event.target.innerText;
  }
// CASE 4: ENTERING RESULT
  else if (event.target.classList.contains("result")){
    if (num_a != "" && num_b != ""){//operation of two numbers
      if (operator == "(a, b) => a / b" && num_b === "0"){//zero division
          result = "MACH MI NED KIRRE BITTE!!!!";
      }
      else{//valid operaton with two numbers
          result = operator(Number(num_a), Number(num_b));
          result = Math.round(result * 1000) / 1000
          numOp = numOp + 1;
      }
    }
    else {//operation with just one number
        result = Number(num_a);
    }
    screenText.textContent = result;//display result
    num_a = result;//the result becomes the new first number, enabling the user to continue operations
    num_b = "";//second number becomes empty, dito
    operator = "";
    numOp = numOp + 1;
  }
  else if (event.target.id == "ESC"){
    num_a = "";
    num_b = "";
    operator = "";
    screenText.textContent = "";
    numOp = 0;
  }
});