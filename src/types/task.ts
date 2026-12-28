export interface Task {
  id: string;
  title: string;
  completed: boolean;
  createdAt: number;
}

export type TaskFilter = 'all' | 'active' | 'done';

export interface TaskCounts {
  all: number;
  active: number;
  done: number;
}
