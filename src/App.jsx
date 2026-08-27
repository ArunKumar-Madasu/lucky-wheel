import { useState } from "react";
import "./App.css";

function App() {

  const [number, setNumber] = useState("?");
  const [rotate, setRotate] = useState(0);

  const generateNumber = () => {

    const randomRotation =
      rotate + 720 + Math.random() * 360;

    setRotate(randomRotation);

    let num;

    do {
      num = Math.floor(Math.random() * 66) + 1;
    } while (num === 12);

    setTimeout(() => {
      setNumber(num);
    }, 3000);
  };

  return (
    <div className="container">

      <h1>Lucky Wheel Spinner</h1>

      <div className="wheel-container">

        {/* Pointer */}
        <div className="pointer">
          ▼
        </div>

        {/* Rotating Wheel */}
        <div
          className="wheel"
          style={{
            transform: `rotate(${rotate}deg)`
          }}
        >
        </div>

        {/* Number stays upright */}
        <div className="number">
          {number}
        </div>

      </div>

      <button onClick={generateNumber}>
        SPIN
      </button>

    </div>
  );
}

export default App;