import { useState } from "react";
import StartScreen from "./components/StartScreen";
import QuizBoard from "./components/QuizBoard";
import PriceLadder from "./components/PriceLadder";
import WinnerScreen from "./components/WinnerScreen";
import BackgroundEffects from "./components/BackgroundEffects";
import questions from "./data/questions";
import "./styles/styles.css";
import Footer from "./components/Footer";

function App() {
  // 💰 7 LEVEL LADDER (0 → 6)
  const prizes = [
    "₦0",
    "₦500",
    "₦1,000",
    "₦1,500",
    "₦2,500",
    "₦3,500",
    "₦5,000",
  ];

  const [gameStarted, setGameStarted] = useState(false);
  const [winner, setWinner] = useState(null);

  const [contestants, setContestants] = useState({
    A: { name: "", level: 0, safe: 0 },
    B: { name: "", level: 0, safe: 0 },
  });

  const [currentPlayer, setCurrentPlayer] = useState("A");
  const [questionIndex, setQuestionIndex] = useState(0);
  const [shuffledQuestions, setShuffledQuestions] = useState([]);

  // 🎬 START GAME  
  const startGame = (nameA, nameB) => {
    const shuffled = [...questions].sort(() => Math.random() - 0.5);

    setContestants({
      A: { name: nameA, level: 0, safe: 0 },
      B: { name: nameB, level: 0, safe: 0 },
    });

    setShuffledQuestions(shuffled);
    setGameStarted(true);
  };

  // ✅ HANDLE ANSWER
  const handleAnswer = (isCorrect) => {

    
    setContestants((prev) => {
      const player = prev[currentPlayer];

      let newLevel = player.level;
      let newSafe = player.safe;

      if (isCorrect) {
        newLevel++;

        // ✅ checkpoint every 2 levels (0,2,4,6)
        if (newLevel % 2 === 0) {
          newSafe = newLevel;
        }
      } else {
        newLevel = player.safe;
      }

      return {
        ...prev,
        [currentPlayer]: {
          ...player,
          level: newLevel,
          safe: newSafe,
        },
      };
    });

    setTimeout(() => {
      const player = contestants[currentPlayer];
      const nextLevel = isCorrect ? player.level + 1 : player.safe;

      // 🏆 FINAL LEVEL WIN
      if (nextLevel === 6 && isCorrect) {
        setWinner({
          name: player.name,
          prize: prizes[6],
        });
        return;
      }

      // 🧠 END OF QUESTIONS → COMPARE WINNER
      if (questionIndex + 1 >= 30) {
        const playerA = contestants.A;
        const playerB = contestants.B;

        const win = playerA.level > playerB.level ? playerA : playerB;

        setWinner({
          name: win.name,
          prize: prizes[win.level],
        });
        return;
      }

      // 🔁 SWITCH TURN
      setCurrentPlayer((prev) => (prev === "A" ? "B" : "A"));
      setQuestionIndex((prev) => prev + 1);
    }, 1500);
  };

  // 🚶 WALK AWAY (NO INTERRUPTION)
  const handleQuit = () => {
    setContestants((prev) => {
      const player = prev[currentPlayer];

      return {
        ...prev,
        [currentPlayer]: {
          ...player,
          level: player.safe,
        },
      };
    });

    setCurrentPlayer((prev) => (prev === "A" ? "B" : "A"));
    setQuestionIndex((prev) => prev + 1);
  };

  // 🟡 START SCREEN
  if (!gameStarted) {
    return <StartScreen onStart={startGame} />;
  }

  // 🏆 WINNER SCREEN
  if (winner) {
    return <WinnerScreen winner={winner} />;
  }

  // 🎮 GAME UI
  return (
    <>
      <BackgroundEffects />

      <div className="game-container">
        <PriceLadder player={contestants.A} side="left" />

        <QuizBoard
          questionData={shuffledQuestions[questionIndex]}
          onAnswer={handleAnswer}
          currentPlayer={contestants[currentPlayer].name}
          onQuit={handleQuit}
        />

        <PriceLadder player={contestants.B} side="right" />
      </div>
      <Footer />
    </>
  );
}

export default App;
