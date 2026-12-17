const OPERATORS = new Set(["+", "−", "×", "÷", "%"]);

function tokenizeExpression(rawExpression) {
  const normalized = rawExpression
    .replaceAll("−", "-")
    .replaceAll("×", "*")
    .replaceAll("÷", "/")
    .replace(/\s+/g, "");

  if (!normalized) {
    throw new Error("Biểu thức trống");
  }

  const tokens = [];
  let index = 0;

  while (index < normalized.length) {
    const ch = normalized[index];
    const prev = tokens[tokens.length - 1];
    const isUnarySign =
      (ch === "-" || ch === "+") &&
      (tokens.length === 0 || prev === "(" || (typeof prev === "string" && ["+", "-", "*", "/", "%"].includes(prev)));

    if ((ch >= "0" && ch <= "9") || ch === "." || isUnarySign) {
      let numStr = ch;
      index += 1;
      while (
        index < normalized.length &&
        ((normalized[index] >= "0" && normalized[index] <= "9") || normalized[index] === ".")
      ) {
        numStr += normalized[index];
        index += 1;
      }

      const num = Number(numStr);
      if (numStr === "-" || numStr === "+" || numStr === "." || Number.isNaN(num)) {
        throw new Error("Số không hợp lệ");
      }
      tokens.push(num);
      continue;
    }

    if ("+-*/%()".includes(ch)) {
      if (ch === "%") {
        const nextChar = normalized[index + 1];
        const isPostfixPercent =
          index === normalized.length - 1 || nextChar === ")" || "+-*/%".includes(nextChar);
        if (isPostfixPercent) {
          tokens.push("%_POSTFIX");
          index += 1;
          continue;
        }
      }
      tokens.push(ch);
      index += 1;
      continue;
    }

    throw new Error("Ký tự không hợp lệ");
  }

  return tokens;
}

function evaluateSafeExpression(rawExpression) {
  const tokens = tokenizeExpression(rawExpression);
  const output = [];
  const ops = [];
  const precedence = { "+": 1, "-": 1, "*": 2, "/": 2, "%": 2 };

  function applyOperator(op) {
    if (op === "%_POSTFIX") {
      if (output.length < 1) {
        throw new Error("Biểu thức không hợp lệ");
      }
      output.push(output.pop() / 100);
      return;
    }

    if (output.length < 2) {
      throw new Error("Biểu thức không hợp lệ");
    }

    const right = output.pop();
    const left = output.pop();

    if (op === "+") {
      output.push(left + right);
    } else if (op === "-") {
      output.push(left - right);
    } else if (op === "*") {
      output.push(left * right);
    } else if (op === "/") {
      if (right === 0) {
        throw new Error("Không thể chia cho 0");
      }
      output.push(left / right);
    } else if (op === "%") {
      if (right === 0) {
        throw new Error("Không thể chia cho 0");
      }
      output.push(left % right);
    }
  }

  for (const token of tokens) {
    if (typeof token === "number") {
      output.push(token);
    } else if (token === "%_POSTFIX") {
      applyOperator("%_POSTFIX");
    } else if (token === "(") {
      ops.push(token);
    } else if (token === ")") {
      while (ops.length > 0 && ops[ops.length - 1] !== "(") {
        applyOperator(ops.pop());
      }
      if (ops.pop() !== "(") {
        throw new Error("Dấu ngoặc không khớp");
      }
    } else {
      while (
        ops.length > 0 &&
        ops[ops.length - 1] !== "(" &&
        precedence[ops[ops.length - 1]] >= precedence[token]
      ) {
        applyOperator(ops.pop());
      }
      ops.push(token);
    }
  }

  while (ops.length > 0) {
    const op = ops.pop();
    if (op === "(") {
      throw new Error("Dấu ngoặc không khớp");
    }
    applyOperator(op);
  }

  if (output.length !== 1 || !Number.isFinite(output[0])) {
    throw new Error("Biểu thức không hợp lệ");
  }

  return Number(output[0].toPrecision(12));
}

function getNextParenChar(expr) {
  let openCount = 0;
  for (const ch of expr) {
    if (ch === "(") {
      openCount += 1;
    } else if (ch === ")") {
      openCount -= 1;
    }
  }

  const lastChar = expr[expr.length - 1];
  const canClose = openCount > 0 && lastChar && !OPERATORS.has(lastChar) && lastChar !== "(";
  return canClose ? ")" : "(";
}

function formatDisplayExpression(expr) {
  return expr.replace(/([+−×÷])/g, " $1 ").trim();
}

document.addEventListener("DOMContentLoaded", function () {
  const expressionEl = document.getElementById("calculator-expression");
  const resultEl = document.getElementById("calculator-result");
  const keysEl = document.getElementById("calculator-keys");

  if (!expressionEl || !resultEl || !keysEl) {
    return;
  }

  let expression = "";

  function updateDisplay(resultText) {
    expressionEl.textContent = expression ? formatDisplayExpression(expression) : "\u00A0";
    resultEl.textContent = resultText;
  }

  function handleClear() {
    expression = "";
    updateDisplay("0");
  }

  function handleAppendValue(value) {
    const lastChar = expression[expression.length - 1];

    if (value === ".") {
      const currentNumber = expression.split(/[+−×÷%()]/).pop() || "";
      if (currentNumber.includes(".")) {
        return;
      }
      if (!expression || OPERATORS.has(lastChar) || lastChar === "(") {
        expression += "0.";
        updateDisplay(resultEl.textContent);
        return;
      }
    }

    if (OPERATORS.has(value)) {
      if (!expression && value !== "−") {
        return;
      }
      if (OPERATORS.has(lastChar) && value !== "%") {
        expression = expression.slice(0, -1) + value;
        updateDisplay(resultEl.textContent);
        return;
      }
    }

    if (lastChar === ")" && ((value >= "0" && value <= "9") || value === "(")) {
      expression += "×" + value;
    } else {
      expression += value;
    }

    updateDisplay(resultEl.textContent);
  }

  function handleParens() {
    const nextParen = getNextParenChar(expression);
    const lastChar = expression[expression.length - 1];

    if (nextParen === "(" && lastChar && ((lastChar >= "0" && lastChar <= "9") || lastChar === ")")) {
      expression += "×(";
    } else {
      expression += nextParen;
    }

    updateDisplay(resultEl.textContent);
  }

  function handleEquals() {
    if (!expression) {
      return;
    }
    try {
      const value = evaluateSafeExpression(expression);
      updateDisplay(String(value));
    } catch (err) {
      updateDisplay("Lỗi");
    }
  }

  keysEl.addEventListener("click", function (event) {
    const btn = event.target.closest("button");
    if (!btn) {
      return;
    }

    const action = btn.dataset.action;
    const value = btn.dataset.value;

    if (action === "clear") {
      handleClear();
    } else if (action === "parens") {
      handleParens();
    } else if (action === "equals") {
      handleEquals();
    } else if (value) {
      handleAppendValue(value);
    }
  });

  document.addEventListener("keydown", function (event) {
    const keyMap = {
      "-": "−",
      "*": "×",
      "/": "÷"
    };

    if ((event.key >= "0" && event.key <= "9") || event.key === "." || event.key === "+" || event.key === "%") {
      handleAppendValue(event.key);
    } else if (keyMap[event.key]) {
      handleAppendValue(keyMap[event.key]);
    } else if (event.key === "(" || event.key === ")") {
      handleAppendValue(event.key);
    } else if (event.key === "Enter" || event.key === "=") {
      event.preventDefault();
      handleEquals();
    } else if (event.key === "Backspace") {
      expression = expression.slice(0, -1);
      updateDisplay(expression ? resultEl.textContent : "0");
    } else if (event.key === "Escape" || event.key.toLowerCase() === "c") {
      handleClear();
    }
  });
});
