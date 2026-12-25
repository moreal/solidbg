import { useContext } from "solid-js";
import { BackgroundContext, BackgroundProvider } from "./contexts/background";
import { Picker } from "./components/Picker";

function App() {
  return (
    <BackgroundProvider>
      <Background />
      <Picker />
    </BackgroundProvider>
  );
}

function Background() {
  const { background } = useContext(BackgroundContext);
  return (
    <div
      id="background"
      style={{
        margin: 0,
        width: "100vw",
        height: "100vh",
        overflow: "hidden",
        "background-color": background(),
      }}
    />
  );
}

export default App;
