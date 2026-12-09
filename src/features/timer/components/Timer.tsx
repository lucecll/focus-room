import { useState } from 'react';
import { useTimer } from '../hooks/useTimer';
import './Timer.css';

interface TimerProps {
  duration?: number;
}

export function Timer({ duration = 25 * 60 }: TimerProps) {
  const [selectedDuration, setSelectedDuration] = useState(
    Math.max(1, Math.min(180, Math.round(duration / 60))),
  );

  const {
    remainingTime,
    isRunning,
    start,
    pause,
    reset,
  } = useTimer(selectedDuration * 60);

  const minutes = Math.floor(remainingTime / 60);
  const seconds = remainingTime % 60;

  const formattedTime = [
    String(minutes).padStart(2, '0'),
    String(seconds).padStart(2, '0'),
  ].join(':');

  const handleDurationChange = (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const value = Number(event.target.value);

    if (!Number.isFinite(value)) return;

    const newDuration = Math.max(
      1,
      Math.min(180, Math.round(value)),
    );

    setSelectedDuration(newDuration);
  };

  return (
    <section className="timer">
      <span className="timer__label">
        TIME TO FOCUS
      </span>

      <h1 className="timer__time">
        {formattedTime}
      </h1>

      <p className="timer__message">
        A little progress, every day.
      </p>

      <div className="timer__duration">
        <label htmlFor="focus-duration">
          Focus duration
        </label>

        <div className="timer__duration-input">
          <button
            type="button"
            className="timer__stepper"
            onClick={() =>
              setSelectedDuration((previous) => Math.max(1, previous - 1))
            }
            disabled={isRunning || selectedDuration <= 1}
            aria-label="Decrease focus duration"
          >
            −
          </button>

          <input
            id="focus-duration"
            type="number"
            min={1}
            max={180}
            step={1}
            value={selectedDuration}
            onChange={handleDurationChange}
            disabled={isRunning}
          />

          <span>min</span>

          <button
            type="button"
            className="timer__stepper"
            onClick={() =>
              setSelectedDuration((previous) => Math.min(180, previous + 1))
            }
            disabled={isRunning || selectedDuration >= 180}
            aria-label="Increase focus duration"
          >
            +
          </button>
        </div>
      </div>

      <div className="timer__controls">
        <button
          type="button"
          onClick={isRunning ? pause : start}
          disabled={!isRunning && remainingTime === 0}
        >
          {isRunning ? 'Pause' : 'Start focus'}
        </button>

        <button type="button" onClick={reset}>
          Reset
        </button>
      </div>
    </section>
  );
}
