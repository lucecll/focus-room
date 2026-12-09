//
//  Timer.tsx
//  
//
//  Created by CARNOY-LEVY, LUCE on 09/12/2026.
//

import { useTimer } from '../hooks/useTimer';
import './Timer.css';

interface TimerProps {
  duration?: number;
}

export function Timer({ duration = 25 * 60 }: TimerProps) {
  const {
    remainingTime,
    isRunning,
    start,
    pause,
    reset,
  } = useTimer(duration);

  const minutes = Math.floor(remainingTime / 60);
  const seconds = remainingTime % 60;

  const formattedTime = [
    String(minutes).padStart(2, '0'),
    String(seconds).padStart(2, '0'),
  ].join(':');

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
