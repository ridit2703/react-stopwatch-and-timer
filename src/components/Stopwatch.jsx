import { useEffect, useState } from "react";
import TimeDisplay from "./TimeDisplay";

export default function Stopwatch() {
  const [time, setTime] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;

    const interval = setInterval(() => {
      setTime((prev) => prev + 1);
      
    }, 1000);

    
    

    return () => clearInterval(interval);
  }, [running]);

  return (
    <div className="card">
      <h2>Stopwatch</h2>

      <TimeDisplay time={time} />

      <div className="buttons">
        <button onClick={() => setRunning(true)}>Start</button>

        <button onClick={() => setRunning(false)}>Pause</button>

        <button
          onClick={() => {
            setRunning(false);
            setTime(0);
          }}
        >
          Reset
        </button>
      </div>
    </div>
  );
}