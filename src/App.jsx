import { useState } from "react";
import Game from "./components/Game";
import "./App.css";

function App() {
  const [games] = useState([
    { title: "Balatro", platform: "Switch", rating: 5, image: "/images/balatro.jpg" },
    { title: "Dave the Diver", platform: "PC", rating: 5, image: "/images/davethediver.jpg" },
    { title: "God of War Ragnarök", platform: "PS5", rating: 5, image: "/images/gow.jpg" },
    { title: "Call of Duty", platform: "PC", rating: 4, image: "/images/cod.jpg" },
    { title: "Forza Horizon 4", platform: "PC", rating: 5, image: "/images/forza horizon 4.jpg" },
    { title: "Dead Frontier 2", platform: "PC", rating: 4, image: "/images/df2.jpg" },
  ]);
  const [platform, setPlatform] = useState("All");

  const shownGames = games.filter((game) => platform === "All" || game.platform === platform);


  return (
    <div className="app">
      <header>
        <h1>Vapor Vault V2</h1>
        <p className="count">Total games: {games.length}</p>
      </header>
      <select value={platform} onChange={(e) => setPlatform(e.target.value)}>
        <option value="All">All</option>
        <option value="Switch">Switch</option>
        <option value="PC">PC</option>
        <option value="PS5">PS5</option>
      </select>
      <div className="grid">
        {shownGames.map((game) => (
          <Game
            key={game.title}
            image={game.image}
            title={game.title}
            platform={game.platform}
            rating={game.rating}
          />
        ))}
      </div>
    </div>
  );
}

export default App;