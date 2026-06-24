import { useEffect, useMemo, useState } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";

function toSeconds(hours, minutes, seconds) {
  return Number(hours) * 3600 + Number(minutes) * 60 + Number(seconds);
}

function formatTime(totalSeconds) {
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return [hours, minutes, seconds].map((part) => String(part).padStart(2, "0")).join(":");
}

export default function TimerWidget() {
  const [inputs, setInputs] = useState({ hours: "0", minutes: "25", seconds: "0" });
  const [remaining, setRemaining] = useState(1500);
  const [running, setRunning] = useState(false);
  const [expired, setExpired] = useState(false);
  const progress = useMemo(() => {
    const total = toSeconds(inputs.hours, inputs.minutes, inputs.seconds) || 1;
    return Math.max(0, Math.min(100, (remaining / total) * 100));
  }, [inputs, remaining]);

  useEffect(() => {
    if (!running) return undefined;
    const intervalId = window.setInterval(() => {
      setRemaining((current) => {
        if (current <= 1) {
          setRunning(false);
          setExpired(true);
          return 0;
        }
        return current - 1;
      });
    }, 1000);
    return () => window.clearInterval(intervalId);
  }, [running]);

  function updateInput(field, value) {
    const cleanValue = String(Math.max(0, Math.min(field === "hours" ? 23 : 59, Number(value || 0))));
    const nextInputs = { ...inputs, [field]: cleanValue };
    setInputs(nextInputs);
    setRemaining(toSeconds(nextInputs.hours, nextInputs.minutes, nextInputs.seconds));
    setRunning(false);
    setExpired(false);
  }

  function resetTimer() {
    setRemaining(toSeconds(inputs.hours, inputs.minutes, inputs.seconds));
    setRunning(false);
    setExpired(false);
  }

  return (
    <section className="widget timer-widget">
      <div className="widget-title">
        <div>
          <p className="eyebrow">Countdown</p>
          <h2>Focus Timer</h2>
        </div>
      </div>
      <div className="timer-face" style={{ background: `conic-gradient(#19c37d ${progress}%, rgba(255,255,255,.12) 0)` }}>
        <strong>{formatTime(remaining)}</strong>
      </div>
      <div className="time-inputs">
        {["hours", "minutes", "seconds"].map((field) => (
          <label key={field}>
            <span>{field.slice(0, 1).toUpperCase()}</span>
            <input type="number" min="0" max={field === "hours" ? "23" : "59"} value={inputs[field]} onChange={(event) => updateInput(field, event.target.value)} />
          </label>
        ))}
      </div>
      <div className="button-row">
        <button className="icon-button" type="button" onClick={() => setRunning((current) => !current)} aria-label={running ? "Pause timer" : "Start timer"}>
          {running ? <Pause size={18} /> : <Play size={18} />}
        </button>
        <button className="icon-button" type="button" onClick={resetTimer} aria-label="Reset timer"><RotateCcw size={18} /></button>
      </div>
      {expired && <p className="success-text">Time is up.</p>}
    </section>
  );
}
