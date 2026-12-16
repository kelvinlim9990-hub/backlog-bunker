import Game from "./components/Game";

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