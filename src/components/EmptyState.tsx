import { CheckCircle2, ClipboardList, ListChecks } from 'lucide-react';
import type { TaskFilter } from '../types/task';

interface EmptyStateProps {
  filter: TaskFilter;
  totalTasks: number;
  onResetFilter: () => void;
  onLoadSampleTasks?: () => void;
}

export function EmptyState({
  filter,
  totalTasks,
  onResetFilter,
  onLoadSampleTasks,
}: EmptyStateProps) {
  if (totalTasks === 0) {
    return (
      <div className="empty-state">
        <div className="empty-state-icon" aria-hidden="true">
          <ClipboardList size={28} strokeWidth={1.75} />
        </div>
        <h2 className="empty-state-title">No tasks yet</h2>
        <p className="empty-state-description">
          Add your first task above to start organizing your day.
        </p>
        {onLoadSampleTasks && (
          <button
            type="button"
            className="empty-state-action"
            onClick={onLoadSampleTasks}
          >
            Load 15 sample tasks
          </button>
        )}
      </div>
    );
  }

  if (filter === 'active') {
    return (
      <div className="empty-state">
        <div className="empty-state-icon is-success" aria-hidden="true">
          <CheckCircle2 size={28} strokeWidth={1.75} />
        </div>
        <h2 className="empty-state-title">All caught up</h2>
        <p className="empty-state-description">
          Every task on your list is complete. Take a breather or add something new.
        </p>
        <button
          type="button"
          className="empty-state-action"
          onClick={onResetFilter}
        >
          View all tasks
        </button>
      </div>
    );
  }

  return (
    <div className="empty-state">
      <div className="empty-state-icon" aria-hidden="true">
        <ListChecks size={28} strokeWidth={1.75} />
      </div>
      <h2 className="empty-state-title">No completed tasks yet</h2>
      <p className="empty-state-description">
        Check off an active task when you finish it to see your progress here.
      </p>
      <button
        type="button"
        className="empty-state-action"
        onClick={onResetFilter}
      >
        View all tasks
      </button>
    </div>
  );
}
