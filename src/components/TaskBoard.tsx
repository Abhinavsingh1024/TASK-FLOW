import type { Task, TaskCounts, TaskFilter } from '../types/task';
import { EmptyState } from './EmptyState';
import { TaskFilters } from './TaskFilters';
import { TaskInput } from './TaskInput';
import { TaskList } from './TaskList';

interface TaskBoardProps {
  tasks: Task[];
  filteredTasks: Task[];
  activeFilter: TaskFilter;
  counts: TaskCounts;
  statusMessage: string;
  onAddTask: (title: string) => void;
  onToggleTask: (id: string) => void;
  onDeleteTask: (id: string) => void;
  onEditTask: (id: string, title: string) => void;
  onFilterChange: (filter: TaskFilter) => void;
  onLoadSampleTasks: () => void;
}

export function TaskBoard({
  tasks,
  filteredTasks,
  activeFilter,
  counts,
  statusMessage,
  onAddTask,
  onToggleTask,
  onDeleteTask,
  onEditTask,
  onFilterChange,
  onLoadSampleTasks,
}: TaskBoardProps) {
  const completionRate =
    counts.all > 0 ? Math.round((counts.done / counts.all) * 100) : 0;

  return (
    <section className="task-board" aria-label="Task workspace">
      <div className="task-card task-composer-card">
        <TaskInput onAddTask={onAddTask} />
      </div>

      <div className="task-card task-list-card">
        <div className="task-toolbar">
          <TaskFilters
            activeFilter={activeFilter}
            counts={counts}
            onFilterChange={onFilterChange}
          />
          <div className="task-progress-summary" aria-label="Completion progress">
            <span className="task-progress-text">
              {counts.done} of {counts.all} completed
            </span>
            <div
              className="task-progress-track"
              role="progressbar"
              aria-valuenow={completionRate}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Percentage of tasks completed"
            >
              <div
                className="task-progress-fill"
                style={{ width: `${completionRate}%` }}
              />
            </div>
          </div>
        </div>

        {filteredTasks.length > 0 ? (
          <TaskList
            tasks={filteredTasks}
            onToggleTask={onToggleTask}
            onDeleteTask={onDeleteTask}
            onEditTask={onEditTask}
          />
        ) : (
          <EmptyState
            filter={activeFilter}
            totalTasks={tasks.length}
            onResetFilter={() => onFilterChange('all')}
            onLoadSampleTasks={onLoadSampleTasks}
          />
        )}
      </div>

      <div className="visually-hidden" role="status" aria-live="polite">
        {statusMessage}
      </div>
    </section>
  );
}
