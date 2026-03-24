import { useState } from "react";
import FadeInUp from "./FadeInUp";

const StartScreen = ({ onStart }) => {
  const [nameA, setNameA] = useState("");
  const [nameB, setNameB] = useState("");

  return (
    <>
      <FadeInUp />
      <div className="start-screen">
        <h1>HOKC PRESENTS: </h1>
        <br />
        <h1>Who Wants To Be A Millionaire</h1>

        <input
          placeholder="Contestant A"
          value={nameA}
          onChange={(e) => setNameA(e.target.value)}
        />

        <input
          placeholder="Contestant B"
          value={nameB}
          onChange={(e) => setNameB(e.target.value)}
        />

        <button onClick={() => onStart(nameA, nameB)}>Start Game</button>
      </div>
    </>
  );
};

export default StartScreen;
