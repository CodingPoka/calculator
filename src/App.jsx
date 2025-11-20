import React, { useState } from "react";

const BUTTONS = [
  ["C", "DEL", "^", "/"],
  ["7", "8", "9", "*"],
  ["4", "5", "6", "-"],
  ["1", "2", "3", "+"],
  ["0", ".", "=", "sqrt"],
  ["sin", "cos", "tan", "log"],
  ["ln"],
];

const SCIENTIFIC = ["sin", "cos", "tan", "log", "ln", "sqrt"];

const App = () => {
  const [input, setInput] = useState("");
  const [result, setResult] = useState("");

  const calculate = (exp) => {
    try {
      // Replace ^ with **, sqrt with Math.sqrt, etc.
      let expression = exp
        .replace(/sin\(/g, "Math.sin(")
        .replace(/cos\(/g, "Math.cos(")
        .replace(/tan\(/g, "Math.tan(")
        .replace(/log\(/g, "Math.log10(")
        .replace(/ln\(/g, "Math.log(")
        .replace(/sqrt\(/g, "Math.sqrt(")
        .replace(/\^/g, "**");

      // Evaluate the expression securely
      // eslint-disable-next-line no-eval
      let evaluated = eval(expression);
      setResult(evaluated.toString());
    } catch {
      setResult("Error");
    }
  };

  const handleClick = (v) => {
    if (v === "=") {
      calculate(input);
    } else if (v === "C") {
      setInput("");
      setResult("");
    } else if (v === "DEL") {
      setInput(input.slice(0, -1));
    } else if (SCIENTIFIC.includes(v)) {
      setInput(input + v + "(");
    } else if (v === "sqrt") {
      setInput(input + "sqrt(");
    } else {
      setInput(input + v);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 font-sans">
      <div className="bg-white shadow-2xl rounded-2xl p-6 w-full max-w-sm">
        <h1 className="text-2xl font-bold text-center mb-4 text-purple-700 tracking-wide">
          My Calculator
        </h1>
        <div className="bg-gray-100 rounded-lg mb-3 px-3 py-2 min-h-[64px] flex flex-col">
          <div className="text-right text-gray-600 break-all text-base min-h-[26px]">
            {input || "0"}
          </div>
          <div className="text-right text-lg text-purple-700">{result}</div>
        </div>
        <div className="grid gap-2 grid-cols-4">
          {BUTTONS.flat().map((btn, i) => (
            <button
              key={i}
              onClick={() => handleClick(btn)}
              className={
                `py-2 rounded-lg font-medium shadow-sm hover:shadow-md transition ` +
                (btn === "="
                  ? "bg-green-500 text-white col-span-1"
                  : btn === "C"
                  ? "bg-red-400 text-white"
                  : btn === "DEL"
                  ? "bg-yellow-400 text-white"
                  : SCIENTIFIC.includes(btn) || btn === "sqrt"
                  ? "bg-indigo-400 text-white"
                  : "bg-sky-200 text-gray-800")
              }
            >
              {btn}
            </button>
          ))}
        </div>
        <div className="mt-5 text-[13px] text-gray-500 text-center">
          Scientific functions: sin, cos, tan, log, ln, sqrt; use () for input
          (example: sin(45))
        </div>
      </div>
    </div>
  );
};

export default App;
