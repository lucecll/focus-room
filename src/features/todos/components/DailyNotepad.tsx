//
//  DailyNotepad.tsx
//  
//
//  Created by CARNOY-LEVY, LUCE on 09/12/2026.
//

import { useState } from 'react';
import type { FormEvent } from 'react';

import { getLocalDate, useTodos } from '../hooks/useTodos';
import type { TaskPriority } from '../types';

import './DailyNotepad.css';

const priorities: TaskPriority[] = [
  'high',
  'medium',
  'low',
];

export function DailyNotepad() {
  const {
    availableDates,
    addTodo,
    toggleTodo,
    deleteTodo,
    getTodosByDate,
  } = useTodos();

  const today = getLocalDate();

  const [selectedDate, setSelectedDate] = useState(today);
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState<TaskPriority>('medium');

  const isToday = selectedDate === today;

  const todos = getTodosByDate(selectedDate);

  const completedCount = todos.filter(
    (todo) => todo.completed,
  ).length;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!isToday || !title.trim()) return;

    addTodo(title, priority, selectedDate);

    setTitle('');
    setPriority('medium');
  };

  const formattedDate = new Date(
    `${selectedDate}T12:00:00`,
  ).toLocaleDateString('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return (
    <section className="notepad">
      <header className="notepad__header">
        <div>
          <span className="notepad__eyebrow">
            THE DAILY PLANNER
          </span>

          <h2>My little to-do list</h2>

          <p>{formattedDate}</p>
        </div>

        <span className="notepad__progress">
          {completedCount}/{todos.length} done
        </span>
      </header>

      <div className="notepad__navigation">
        <label htmlFor="notepad-date">
          Browse your lists
        </label>

        <select
          id="notepad-date"
          value={selectedDate}
          onChange={(event) => setSelectedDate(event.target.value)}
        >
          <option value={today}>Today</option>

          {availableDates
            .filter((date) => date < today)
            .map((date) => (
              <option key={date} value={date}>
                {new Date(`${date}T12:00:00`).toLocaleDateString(
                  'en-GB',
                  {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric',
                  },
                )}
              </option>
            ))}
        </select>
      </div>

      <div className="notepad__paper">
        {todos.length === 0 ? (
          <p className="notepad__empty">
            {isToday
              ? 'A fresh page, a fresh start...'
              : 'No tasks recorded for this day.'}
          </p>
        ) : (
          <ul className="notepad__list">
            {todos.map((todo) => (
              <li
                key={todo.id}
                className={`notepad__item ${
                  todo.completed ? 'notepad__item--completed' : ''
                }`}
              >
                <label className="notepad__task">
                  <input
                    type="checkbox"
                    checked={todo.completed}
                    disabled={!isToday}
                    onChange={() => toggleTodo(todo.id)}
                    className="task-checkbox"
                  />

                  <span>{todo.title}</span>
                </label>

                <span
                  className={`notepad__priority notepad__priority--${todo.priority}`}
                  title={`${todo.priority} priority`}
                >
                  {todo.priority}
                </span>

                {isToday && (
                  <button
                    type="button"
                    className="notepad__delete"
                    aria-label={`Delete ${todo.title}`}
                    onClick={() => deleteTodo(todo.id)}
                  >
                    ×
                  </button>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>

      {isToday && (
        <form className="notepad__form" onSubmit={handleSubmit}>
          <input
            type="text"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="Write down a task..."
            aria-label="New task"
            maxLength={200}
            required
          />

          <div className="notepad__form-actions">
            <select
              value={priority}
              onChange={(event) =>
                setPriority(event.target.value as TaskPriority)
              }
              aria-label="Task priority"
            >
              {priorities.map((value) => (
                <option key={value} value={value}>
                  {value.charAt(0).toUpperCase() + value.slice(1)}
                  {' priority'}
                </option>
              ))}
            </select>

            <button type="submit">
              + Add task
            </button>
          </div>
        </form>
      )}

      {!isToday && (
        <button
          type="button"
          className="notepad__back"
          onClick={() => setSelectedDate(today)}
        >
          ← Back to today
        </button>
      )}
    </section>
  );
}
