const prizes = [
  "₦0",
  "₦500",
  "₦1,000",
  "₦1,500",
  "₦2,500",
  "₦3,500",
  "₦5,000",
];

const PriceLadder = ({ player, side }) => {
  return (
    <div className={`ladder ${side}`}>
      <h2>{player.name}</h2>

      {[...prizes].reverse().map((price, index) => {
        const realIndex = prizes.length - 1 - index;

        return (
          <div
            key={index}
            className={`ladder-item 
              ${realIndex === player.level ? "active" : ""}
              ${realIndex % 2 === 0 ? "checkpoint" : ""}
              ${
                realIndex % 2 === 0 &&
                player.level >= realIndex
                  ? "checkpoint-hit"
                  : ""
              }`}
          >
            {price}
          </div>
        );
      })}
    </div>
  );
};

export default PriceLadder;