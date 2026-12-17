import { useState } from "react";
import Game from "./components/Game";
import "./App.css";

function App() {
  const [games] = useState([
    { title: "Balatro", platform: "Switch", rating: 5, image: "/images/balatro.jpg" },
    { title: "Dave the Diver", platform: "PC", rating: 5, image: "/images/davethediver.jpg" },
    { title: "God of War Ragnarök", platform: "PS5", rating: 5, image: "/images/gow.jpg" },
  ]);

  return (
    <div>
      {games.map((game) => (
        <Game
          key={game.title}
          image={game.image}
          title={game.title}
          platform={game.platform}
          rating={game.rating}
        />
      ))}
    </div>
  );
}

export default App;