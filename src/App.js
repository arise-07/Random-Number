import { useState } from "react";
import "./index.css";

function App() {
  const [number, setNumber] = useState(null);

  const generate = () => {
    setNumber(Math.floor(Math.random() * 100) + 1);
  };

  return (
    <div className="container">
      <h1>Random Generator</h1>
      <button onClick={generate}>Generate</button>
      {number && <p className="result">{number}</p>}
    </div>
  );
}

export default App;