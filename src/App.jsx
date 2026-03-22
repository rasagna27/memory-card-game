import { useState, useEffect } from "react";

const images = ["🍎", "🍌", "🍇", "🍉", "🍒", "🥝"];

function shuffleCards() {
  return [...images, ...images]
    .map((item, index) => ({
      id: index,
      value: item,
      matched: false,
    }))
    .sort(() => Math.random() - 0.5);
}

export default function App() {
  const [cards, setCards] = useState(shuffleCards());
  const [flipped, setFlipped] = useState([]);
  const [moves, setMoves] = useState(0);
  const [time, setTime] = useState(0);

  // Timer
  useEffect(() => {
    const timer = setInterval(() => {
      setTime((t) => t + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Match logic
  useEffect(() => {
    if (flipped.length === 2) {
      setMoves((m) => m + 1);

      const [first, second] = flipped;

      if (cards[first].value === cards[second].value) {
        setCards((prev) =>
          prev.map((card, i) =>
            i === first || i === second
              ? { ...card, matched: true }
              : card
          )
        );
        setFlipped([]);
      } else {
        setTimeout(() => setFlipped([]), 800);
      }
    }
  }, [flipped, cards]);

  const handleClick = (index) => {
    if (
      flipped.length === 2 ||
      flipped.includes(index) ||
      cards[index].matched
    )
      return;

    setFlipped([...flipped, index]);
  };

  const restartGame = () => {
    setCards(shuffleCards());
    setFlipped([]);
    setMoves(0);
    setTime(0);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      <h1>Memory Card Game 🧠</h1>
      <p>Moves: {moves} | Time: {time}s</p>
      <button onClick={restartGame}>Restart</button>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 80px)",
          gap: "10px",
          justifyContent: "center",
          marginTop: "20px",
        }}
      >
        {cards.map((card, index) => (
          <div
            key={card.id}
            onClick={() => handleClick(index)}
            style={{
              width: "80px",
              height: "80px",
              fontSize: "30px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background:
                flipped.includes(index) || card.matched
                  ? "#fff"
                  : "#333",
              color:
                flipped.includes(index) || card.matched
                  ? "#000"
                  : "#333",
              borderRadius: "10px",
              cursor: "pointer",
            }}
          >
            {flipped.includes(index) || card.matched
              ? card.value
              : "?"}
          </div>
        ))}
      </div>

      {cards.every((card) => card.matched) && (
        <h2>🎉 You Won!</h2>
      )}
    </div>
  );
}