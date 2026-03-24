import { useEffect, useState } from "react";
import '../styles/styles.css'

const WalkAway = ({ name, amount, onContinue }) => {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    setTimeout(() => setAnimate(true), 100);
  }, []);

  return (
    <div className="walkaway-screen">
      <div className={`walk-card ${animate ? "show" : ""}`}>
        <h1>🚶 Walk Away</h1>

        <h2 className="walk-name">{name}</h2>

        <p className="walk-amount">
          Walked away with <strong>{amount}</strong>
        </p>

        <button onClick={onContinue}>
          Continue Game
        </button>
      </div>
    </div>
  );
};

export default WalkAway;