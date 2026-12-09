//
//  types.ts
//  
//
//  Created by CARNOY-LEVY, LUCE on 09/12/2026.
//

export type TaskPriority = 'high' | 'medium' | 'low';

export interface Todo {
  id: string;
  title: string;
  priority: TaskPriority;
  completed: boolean;
  date: string;
  createdAt: string;
}
