import { TimeConverter } from "./containers/TimeConverter";
import "./App.css";

function App() {
  return (
    <div className="clock-container">
      <h1>Berlin Clock</h1>
      <p>
        The Berlin Clock (also known as the Mengenlehreuhr) uses lamps to
        represent the time. The top lamp blinks every second. The next row of
        four red lamps each represents five hours. The following row of four red
        lamps each represents one hour. Then the next row of eleven lamps shows
        five‑minute blocks (every third lamp is red to mark quarter hours). The
        last row shows the remaining minutes one by one.
      </p>
      <TimeConverter />
    </div>
  );
}

export default App;
