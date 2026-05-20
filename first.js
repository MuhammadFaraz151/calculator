const buttons = document.getElementById("buttons");
const display = document.getElementById("display");

buttons.addEventListener("click", (e) => {
  if (e.target.tagName !== "BUTTON") return;

  const val = e.target.textContent;

  function isValid(expr) {
    return expr.length > 0 && !/[+\-*/.]$/.test(expr);
  }

  if (val === "C") {
    display.value = "";
  }

  else if (val === "=") {
    try {
      if (isValid(display.value)) {
        display.value = eval(display.value);
      } else {
        display.value ;
      }
    } catch (err) {
      display.value ;
    }
  }

  else {
    display.value += val;
  }
});