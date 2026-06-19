import { useState } from "react";
import "./App.css";

function App() {
  const [count, setData] = useState(100)

  function increment() {
    setData(count + 1)
  }

  function decrement() {
    setData(count - 1)
  }

  function multiply() {
    setData(count * 2);
  }

  function divide() {
    setData(count / 2);
  }

  return (
    <>
  <h1>{count}</h1>

  <div className="btns">
    <button onClick={increment}>+</button>
    <button onClick={decrement}>-</button>
    <button onClick={multiply}>×</button>
    <button onClick={divide}>÷</button>
  </div>
</>

  );
}

export default App;
