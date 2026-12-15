"use client";

import { useState, useEffect, useRef } from "react";

interface HistoryItem {
  expression: string;
  result: string;
}

export function CalculatorWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [displayValue, setDisplayValue] = useState("0");
  const [previousValue, setPreviousValue] = useState<number | null>(null);
  const [operator, setOperator] = useState<string | null>(null);
  const [waitingForNewValue, setWaitingForNewValue] = useState(false);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);
  
  const toggleCalculator = () => setIsOpen(!isOpen);

  const inputDigit = (digit: string) => {
    if (waitingForNewValue) {
      setDisplayValue(digit);
      setWaitingForNewValue(false);
    } else {
      setDisplayValue(displayValue === "0" ? digit : displayValue + digit);
    }
  };

  const inputDot = () => {
    if (waitingForNewValue) {
      setDisplayValue("0.");
      setWaitingForNewValue(false);
    } else if (displayValue.indexOf(".") === -1) {
      setDisplayValue(displayValue + ".");
    }
  };

  const clearDisplay = () => {
    setDisplayValue("0");
    setPreviousValue(null);
    setOperator(null);
    setWaitingForNewValue(false);
  };

  const performOperation = (nextOperator: string) => {
    const inputValue = parseFloat(displayValue);

    if (previousValue == null) {
      if (nextOperator !== "=") {
        setPreviousValue(inputValue);
      }
    } else if (operator && !waitingForNewValue) {
      const currentValue = previousValue || 0;
      let newValue = currentValue;

      if (operator === "+") newValue = currentValue + inputValue;
      else if (operator === "-") newValue = currentValue - inputValue;
      else if (operator === "*") newValue = currentValue * inputValue;
      else if (operator === "/") newValue = currentValue / inputValue;

      // Handle precision issues
      newValue = parseFloat(newValue.toFixed(10));

      setDisplayValue(String(newValue));
      setPreviousValue(newValue);

      const expression = `${currentValue} ${operator} ${inputValue}`;
      setHistory(prev => [...prev.slice(-3), { expression, result: String(newValue) }]); // Keep last 4
    }

    setWaitingForNewValue(true);
    if (nextOperator === "=") {
      setOperator(null);
      setPreviousValue(null);
    } else {
      setOperator(nextOperator);
    }
  };

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't interfere if user is typing in an input field, except Escape to close
      if (document.activeElement?.tagName === "INPUT" || document.activeElement?.tagName === "TEXTAREA") {
        if (e.key === "Escape") {
            e.preventDefault();
            toggleCalculator();
        }
        return; 
      }

      const { key } = e;
      if (/^[0-9]$/.test(key)) {
        e.preventDefault();
        inputDigit(key);
      } else if (key === "." || key === ",") {
        e.preventDefault();
        inputDot();
      } else if (key === "+" || key === "-" || key === "*" || key === "/") {
        e.preventDefault();
        performOperation(key);
      } else if (key === "Enter" || key === "=") {
        e.preventDefault();
        performOperation("=");
      } else if (key === "Escape") {
        e.preventDefault();
        if (displayValue !== "0" || previousValue !== null) clearDisplay();
        else toggleCalculator();
      } else if (key === "Backspace") {
        e.preventDefault();
        if (!waitingForNewValue) {
          setDisplayValue(prev => prev.length > 1 ? prev.slice(0, -1) : "0");
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, displayValue, previousValue, operator, waitingForNewValue]); // Re-bind on state changes

  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen]);

  return (
    <div ref={containerRef} className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {isOpen && (
        <div className="mb-4 bg-neutral-900 border border-neutral-800 rounded-sm shadow-2xl p-4 w-72 overflow-hidden animate-in slide-in-from-bottom-5 fade-in-20">
          <div className="flex justify-between items-center mb-2">
            <h3 className="font-semibold text-sm tracking-tight text-white">Calculadora</h3>
            <button 
              onClick={toggleCalculator}
              className="text-neutral-400 hover:text-neutral-200"
            >
              ✕
            </button>
          </div>
          
          {/* History */}
          {history.length > 0 && (
            <div className="flex flex-col gap-1 mb-2">
              <div className="flex justify-between items-center px-1">
                <span className="text-[10px] uppercase font-bold text-neutral-500">Historial</span>
                <button 
                  onClick={() => setHistory([])}
                  className="text-[10px] uppercase font-bold text-red-400 hover:text-red-300 transition-colors"
                >
                  Limpiar
                </button>
              </div>
              <div className="max-h-24 overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-neutral-700">
                {history.map((item, i) => (
                  <div key={i} className="text-right text-xs">
                    <span className="text-neutral-500">{item.expression} = </span>
                    <span className="text-neutral-300 font-medium">{item.result}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="bg-neutral-800 rounded-sm p-3 mb-4 text-right overflow-hidden break-all min-h-[4rem] flex flex-col justify-end border border-neutral-700 shadow-inner">
            <span className="text-xs text-neutral-500 min-h-[1rem]">
              {previousValue !== null && operator ? `${previousValue} ${operator}` : ""}
            </span>
            <span className="text-3xl font-light tracking-tighter text-white">
              {displayValue}
            </span>
          </div>

          <div className="grid grid-cols-4 gap-2">
            <button onClick={clearDisplay} className="col-span-2 bg-red-900/40 text-red-300 p-3 rounded-sm font-medium hover:bg-red-900/50 transition-colors">C</button>
            <button onClick={() => performOperation("/")} className="bg-neutral-800 p-3 rounded-sm font-medium hover:bg-neutral-700 transition-colors text-yellow-200">÷</button>
            <button onClick={() => performOperation("*")} className="bg-neutral-800 p-3 rounded-sm font-medium hover:bg-neutral-700 transition-colors text-yellow-200">×</button>

            <button onClick={() => inputDigit("7")} className="bg-black border border-neutral-800 p-3 rounded-sm font-medium hover:bg-neutral-900 transition-colors shadow-sm text-white">7</button>
            <button onClick={() => inputDigit("8")} className="bg-black border border-neutral-800 p-3 rounded-sm font-medium hover:bg-neutral-900 transition-colors shadow-sm text-white">8</button>
            <button onClick={() => inputDigit("9")} className="bg-black border border-neutral-800 p-3 rounded-sm font-medium hover:bg-neutral-900 transition-colors shadow-sm text-white">9</button>
            <button onClick={() => performOperation("-")} className="bg-neutral-800 p-3 rounded-sm font-medium hover:bg-neutral-700 transition-colors text-yellow-200">−</button>

            <button onClick={() => inputDigit("4")} className="bg-black border border-neutral-800 p-3 rounded-sm font-medium hover:bg-neutral-900 transition-colors shadow-sm text-white">4</button>
            <button onClick={() => inputDigit("5")} className="bg-black border border-neutral-800 p-3 rounded-sm font-medium hover:bg-neutral-900 transition-colors shadow-sm text-white">5</button>
            <button onClick={() => inputDigit("6")} className="bg-black border border-neutral-800 p-3 rounded-sm font-medium hover:bg-neutral-900 transition-colors shadow-sm text-white">6</button>
            <button onClick={() => performOperation("+")} className="bg-neutral-800 p-3 rounded-sm font-medium hover:bg-neutral-700 transition-colors text-yellow-200">+</button>

            <button onClick={() => inputDigit("1")} className="bg-black border border-neutral-800 p-3 rounded-sm font-medium hover:bg-neutral-900 transition-colors shadow-sm text-white">1</button>
            <button onClick={() => inputDigit("2")} className="bg-black border border-neutral-800 p-3 rounded-sm font-medium hover:bg-neutral-900 transition-colors shadow-sm text-white">2</button>
            <button onClick={() => inputDigit("3")} className="bg-black border border-neutral-800 p-3 rounded-sm font-medium hover:bg-neutral-900 transition-colors shadow-sm text-white">3</button>
            <button onClick={() => performOperation("=")} className="row-span-2 bg-yellow-100 text-black p-3 rounded-sm font-medium hover:bg-yellow-200 transition-colors shadow-md">=</button>

            <button onClick={() => inputDigit("0")} className="col-span-2 bg-black border border-neutral-800 p-3 rounded-sm font-medium hover:bg-neutral-900 transition-colors shadow-sm text-white">0</button>
            <button onClick={inputDot} className="bg-black border border-neutral-800 p-3 rounded-sm font-medium hover:bg-neutral-900 transition-colors shadow-sm text-white">.</button>
          </div>
        </div>
      )}

      <button
        onClick={toggleCalculator}
        className="w-14 h-14 flex items-center justify-center rounded-full bg-yellow-100 text-black shadow-lg hover:bg-yellow-200 hover:scale-105 active:scale-95 transition-all outline-none focus:ring-4 focus:ring-yellow-200/30"
        title="Abrir calculadora"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect width="16" height="20" x="4" y="2" rx="2"/>
          <line x1="8" x2="16" y1="6" y2="6"/>
          <line x1="16" x2="16" y1="14" y2="18"/>
          <path d="M16 10h.01"/>
          <path d="M12 10h.01"/>
          <path d="M8 10h.01"/>
          <path d="M12 14h.01"/>
          <path d="M8 14h.01"/>
          <path d="M12 18h.01"/>
          <path d="M8 18h.01"/>
        </svg>
      </button>
    </div>
  );
}
