import { useState } from 'react';
import { Header } from './components/Header';
import { TaskBoard } from './components/TaskBoard';
import { DEFAULT_TASKS } from './data/defaultTasks';
import { useLocalStorage } from './hooks/useLocalStorage';
import type { Task, TaskCounts, TaskFilter } from './types/task';
import './App.css';

const TASKS_STORAGE_KEY = 'taskflow.tasks.v2';

function isValidTask(value: unknown): value is Task {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const candidate = value as Record<string, unknown>;
  return (
    typeof candidate.id === 'string' &&
    candidate.id.length > 0 &&
    typeof candidate.title === 'string' &&
    candidate.title.trim().length > 0 &&
    typeof candidate.completed === 'boolean' &&
    typeof candidate.createdAt === 'number' &&
    Number.isFinite(candidate.createdAt)
  );
}

function isTaskArray(value: unknown): value is Task[] {
  return Array.isArray(value) && value.every(isValidTask);
}

function createTaskId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

export function App() {
  const [tasks, setTasks] = useLocalStorage<Task[]>(
    TASKS_STORAGE_KEY,
    DEFAULT_TASKS,
    isTaskArray,
  );
  const [activeFilter, setActiveFilter] = useState<TaskFilter>('all');
  const [statusMessage, setStatusMessage] = useState('');

  const counts: TaskCounts = tasks.reduce<TaskCounts>(
    (acc, task) => {
      acc.all += 1;
      if (task.completed) {
        acc.done += 1;
      } else {
        acc.active += 1;
      }
      return acc;
    },
    { all: 0, active: 0, done: 0 },
  );

  const filteredTasks = tasks.filter((task) => {
    if (activeFilter === 'active') {
      return !task.completed;
    }
    if (activeFilter === 'done') {
      return task.completed;
    }
    return true;
  });

  const handleAddTask = (title: string) => {
    const newTask: Task = {
      id: createTaskId(),
      title,
      completed: false,
      createdAt: Date.now(),
    };
    setTasks((prev) => [newTask, ...prev]);
    setStatusMessage(`Added task "${title}".`);
  };

  const handleToggleTask = (id: string) => {
    const target = tasks.find((task) => task.id === id);
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    );

    if (target) {
      setStatusMessage(
        !target.completed
          ? `Marked "${target.title}" as completed.`
          : `Marked "${target.title}" as active.`,
      );
    }
  };

  const handleDeleteTask = (id: string) => {
    const target = tasks.find((task) => task.id === id);
    setTasks((prev) => prev.filter((task) => task.id !== id));
    if (target) {
      setStatusMessage(`Deleted task "${target.title}".`);
    }
  };

  const handleEditTask = (id: string, title: string) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, title } : task)),
    );
    setStatusMessage(`Updated task to "${title}".`);
  };

  const handleLoadSampleTasks = () => {
    setTasks(DEFAULT_TASKS);
    setActiveFilter('all');
    setStatusMessage(`Loaded ${DEFAULT_TASKS.length} sample tasks.`);
  };

  return (
    <div className="app-shell">
      <Header
        totalTasks={counts.all}
        activeTasks={counts.active}
        completedTasks={counts.done}
      />

      <main className="app-main">
        <TaskBoard
          tasks={tasks}
          filteredTasks={filteredTasks}
          activeFilter={activeFilter}
          counts={counts}
          statusMessage={statusMessage}
          onAddTask={handleAddTask}
          onToggleTask={handleToggleTask}
          onDeleteTask={handleDeleteTask}
          onEditTask={handleEditTask}
          onFilterChange={setActiveFilter}
          onLoadSampleTasks={handleLoadSampleTasks}
        />
      </main>
    </div>
  );
}

export default App;
