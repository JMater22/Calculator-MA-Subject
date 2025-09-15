
let numberBtn = 19;
let text = new Array("C", "DEL", "%", "/", 
                     "7", "8", "9", "*", "4", 
                     "5", "6", "-", "1", "2", 
                     "3", "+", "0", ".", "=");
let answer = "";

document.addEventListener('DOMContentLoaded', function () {
    let outerDiv = document.querySelector('.buttons-container');  
    let input = document.querySelector('.inputText input');  

    for (let i = 0; i < numberBtn; i++) {
        let innerButton = document.createElement("button");

        // Convert symbols for display
        if (text[i] == "/") {
            innerButton.textContent = "÷";
            
            innerButton.className = "button-DIVIDE";
        } else if (text[i] == "*") {
            innerButton.textContent = "×";
            innerButton.className = "button-MULTIPLY";
        } else if (text[i] == "+") {
            innerButton.textContent = "+";
            innerButton.className = "button-PLUS";
        } else if (text[i] == "-") {
            innerButton.textContent = "-";
            innerButton.className = "button-MINUS";
        } else if (text[i] == "=") {
            innerButton.textContent = "=";
            innerButton.className = "button-EQUALS";
        } else if (text[i] == ".") {
            innerButton.textContent = ".";
            innerButton.className = "button-DOT";
        } else {
            innerButton.className = `button-${text[i].replace(/\+/g, 'plus').replace(/-/g, 'minus').replace(/=/g, 'equal')}`;
            innerButton.textContent = text[i];
        }
        function isOperator(char) {
            return ["+", "-", "*", "/", "%"].includes(char);
        }
        innerButton.addEventListener('click', function () {
            //Clear kapag nag error or undefined
            if (input.value == "Error" || input.value == "Input Value First!") {
                input.value = "";
                answer = "";  // Reset answer 
            }

            // Handle ung mga button
            if (innerButton.textContent === "C") {
                answer = "";
                input.value = "";  // Clear input
            } else if (innerButton.textContent === "DEL") {
                answer = answer.slice(0, -1);  // Remove last character
                input.value = answer;  // Update input value
            } else if (innerButton.textContent === "=") {
                try {
                    if (answer === "") {
                        input.value = "Input Value First!";
                    } else {
                        // Replace symbols for eval to, gamit ang reg ex
                        let evalExpression = answer.replace(/÷/g, "/").replace(/×/g, "*");
                        input.value = eval(evalExpression);  // Evaluate the expression
                        answer = input.value;  // Update answer with result
                    }
                } catch (error) {
                    input.value = "Error";  // Handle invalid expressions
                    answer = "";  // Reset answer in case of error
                }
            } else if (["÷", "×", "+", "-", "%"].includes(innerButton.textContent)) {
                // Map display operator to actual eval operator
                let actualOperator = innerButton.textContent === "÷" ? "/" :
                                    innerButton.textContent === "×" ? "*" :
                                    innerButton.textContent;

                // If last char of answer is operator → replace it
                if (answer.length > 0 && isOperator(answer[answer.length - 1])) {
                    // Replace last in both answer (internal) and input (display)
                    answer = answer.slice(0, -1) + actualOperator;
                    input.value = input.value.slice(0, -1) + innerButton.textContent;
                } else {
                    // Otherwise just add it
                    answer += actualOperator;
                    input.value += innerButton.textContent;
                }
            } else {
                answer += innerButton.textContent;  // Add to answer string
                input.value += innerButton.textContent;  // Update input display
            }
        });

        outerDiv.appendChild(innerButton);  // Append button to container
    }
});