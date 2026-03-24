import { useEffect, useState } from "react";

const WinnerScreen = ({ winner }) => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    setTimeout(() => setShow(true), 200);
  }, []);

  return (
    <div className="winner-screen">
      <div className={`winner-card ${show ? "show" : ""}`}>
        <h1>🏆 WINNER 🏆</h1>
        <h2>{winner.name}</h2>
        <p>Won {winner.prize}</p>

        <button onClick={() => window.location.reload()}>
          Play Again
        </button>
      </div>
    </div>
  );
};

export default WinnerScreen;