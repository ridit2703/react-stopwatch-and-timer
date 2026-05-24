import { useEffect, useState } from "react";
import TimeDisplay from "./TimeDisplay";

export default function Timer() {
  const [minutes, setMinutes] = useState("");
  const [time, setTime] = useState(0);
  const [running, setRunning] = useState(false);
  const [isTimeUp, setIsTimeUp] = useState(false);

  useEffect(() => {
    if (!running || time <= 0) return;

    const interval = setInterval(() => {
    setTime((prev) => {
      if (prev === 1) {
        setRunning(false);
        setIsTimeUp(true);
        return 0;
      }
      return prev - 1;
    });
  }, 1000);

    return () => clearInterval(interval);
  }, [running, time]);

  

  const setTimer = () => {
    setTime(Number(minutes) * 60);
  };

  return (
    <div className="card">
      <h2>Timer</h2>

      <div className="input-group">
        <input
          type="number"
          placeholder="Enter minutes"
          value={minutes}
          onChange={(e) => setMinutes(e.target.value)}
        />

        <button onClick={setTimer}>Set</button>
      </div>

      <TimeDisplay time={time} />
      {isTimeUp && <h3>Time's Up ⏰</h3>}

      <div className="buttons">
        <button onClick={() => time > 0 && setRunning(true)}>
          Start
        </button>

        <button onClick={() => setRunning(false)}>
          Pause
        </button>

        <button
          onClick={() => {
            setRunning(false);
            setTime(0);
            setMinutes("");
            setIsTimeUp(false)
          }}
        >
          Reset
        </button>
      </div>
    </div>
  );
}