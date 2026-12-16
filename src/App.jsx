import Game from "./components/Game";
import "./App.css";

function App() {
  return (
    <Game image="/images/balatro.jpg"
      title="Balatro"
      platform="PC"
      rating={4.5}
    />
  );
}

export default App;