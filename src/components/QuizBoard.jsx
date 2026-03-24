import { useState } from "react";

const QuizBoard = ({
  questionData,
  onAnswer,
  currentPlayer,
  onQuit,
}) => {
  const [selected, setSelected] = useState(null);
  const [confirm, setConfirm] = useState(false);

  const handleClick = (opt) => {
    setSelected(opt);
    setConfirm(true);
  };

  const confirmAnswer = () => {
    const isCorrect = selected === questionData.answer;
    onAnswer(isCorrect);
    setSelected(null);
    setConfirm(false);
  };

  return (
    <div className="quiz-board">
      <h2>{currentPlayer}'s Turn</h2>
      <h3>{questionData?.question}</h3>

      <div className="options">
        {questionData?.options.map((opt, i) => (
          <div
            key={i}
            className="option"
            onClick={() => !confirm && handleClick(opt)}
          >
            {opt}
          </div>
        ))}
      </div>

      {confirm && (
        <div>
          <p>Final answer?</p>
          <button onClick={confirmAnswer}>Yes</button>
          <button onClick={() => setConfirm(false)}>No</button>
        </div>
      )}

      <button onClick={onQuit}>Walk Away</button>
    </div>
  );
};

export default QuizBoard;