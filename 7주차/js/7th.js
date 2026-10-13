function addNumber() {
    calculateNumbers("+");
}

function subtractNumber() {
    calculateNumbers("-");
}

function multiplyNumber() {
    calculateNumbers("*");
}

function divideNumber() {
    calculateNumbers("/");
}

function calculateNumbers(operator) {
    var num1 = parseFloat(prompt("첫 번째 숫자를 입력해주세요:"));
    var num2 = parseFloat(prompt("두 번째 숫자를 입력해주세요:"));

    if (isNaN(num1) || isNaN(num2)) {
        alert("숫자를 입력해 주세요.");
        return;
    }

    if (operator === "/" && num2 === 0) {
        alert("0으로 나눌 수 없습니다.");
        return;
    }

    var result;
    if (operator === "+") {
        result = num1 + num2;
    } else if (operator === "-") {
        result = num1 - num2;
    } else if (operator === "*") {
        result = num1 * num2;
    } else {
        result = num1 / num2;
    }

    alert("결과는 " + result + "입니다.");
}
