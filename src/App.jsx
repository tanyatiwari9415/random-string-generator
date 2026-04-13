import React, { useState, useCallback, useEffect } from "react";
import "./App.css";

function App() {
  const [randomString, setRandomString] = useState("");
  const [length, setLength] = useState(8);

  const generateRandomString = useCallback(() => {
    const characters =
      "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

    let result = "";

    for (let i = 0; i < length; i++) {
      const randomIndex = Math.floor(
        Math.random() * characters.length
      );
      result += characters[randomIndex];
    }

    setRandomString(result);
  }, [length]);

  useEffect(() => {
    generateRandomString();
  }, [generateRandomString]);

  return (
    <div className="container">
      <h1>Random String Generator</h1>

      <input
        type="number"
        value={length}
        onChange={(e) => setLength(Number(e.target.value))}
        min="1"
        max="20"
      />

      <button onClick={generateRandomString}>
        Generate String
      </button>

      <h2>{randomString}</h2>
    </div>
  );
}

export default App;