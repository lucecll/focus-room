//
//  useTodos.ts
//  
//
//  Created by CARNOY-LEVY, LUCE on 09/12/2026.
//

import { useEffect, useMemo, useState } from 'react';
import type { TaskPriority, Todo } from '../types';

const STORAGE_KEY = 'focus-room-todos';

const priorityOrder: Record<TaskPriority, number> = {
  high: 0,
  medium: 1,
  low: 2,
};

function loadTodos(): Todo[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);

    if (!stored) return [];

    const parsed: unknown = JSON.parse(stored);

    return Array.isArray(parsed) ? parsed as Todo[] : [];
  } catch {
    return [];
  }
}

export function getLocalDate(date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
}

export function useTodos() {
  const [todos, setTodos] = useState<Todo[]>(loadTodos);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }, [todos]);

  const addTodo = (
    title: string,
    priority: TaskPriority,
    date: string,
  ) => {
    const trimmedTitle = title.trim();

    if (!trimmedTitle) return;

    const todo: Todo = {
      id: crypto.randomUUID(),
      title: trimmedTitle,
      priority,
      completed: false,
      date,
      createdAt: new Date().toISOString(),
    };

    setTodos((previous) => [...previous, todo]);
  };

  const toggleTodo = (id: string) => {
    setTodos((previous) =>
      previous.map((todo) =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo,
      ),
    );
  };

  const deleteTodo = (id: string) => {
    setTodos((previous) =>
      previous.filter((todo) => todo.id !== id),
    );
  };

  const getTodosByDate = (date: string): Todo[] => {
    return todos
      .filter((todo) => todo.date === date)
      .sort((a, b) => {
        return priorityOrder[a.priority] - priorityOrder[b.priority];
      });
  };
    
  const availableDates = useMemo(
    () => [...new Set(todos.map((todo) => todo.date))]
      .sort((a, b) => b.localeCompare(a)),
    [todos],
  );

  return {
    todos,
    availableDates,
    addTodo,
    toggleTodo,
    deleteTodo,
    getTodosByDate,
  };
}
