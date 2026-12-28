import { CheckSquare } from 'lucide-react';

interface HeaderProps {
  totalTasks: number;
  activeTasks: number;
  completedTasks: number;
}

export function Header({
  totalTasks,
  activeTasks,
  completedTasks,
}: HeaderProps) {
  return (
    <header className="app-header">
      <div className="app-header-inner">
        <div className="brand">
          <div className="brand-logo" aria-hidden="true">
            <CheckSquare size={22} strokeWidth={2.25} />
          </div>
          <div className="brand-copy">
            <h1 className="brand-title">TaskFlow</h1>
            <p className="brand-subtitle">
              Organize priorities, stay focused, and ship every day.
            </p>
          </div>
        </div>

        <div className="header-stats" aria-label="Task summary">
          <div className="stat-pill stat-pill-primary">
            <span className="stat-label">Total tasks</span>
            <span className="stat-value">{totalTasks}</span>
          </div>
          <div className="stat-pill-group">
            <span className="stat-meta">{activeTasks} active</span>
            <span className="stat-dot" aria-hidden="true" />
            <span className="stat-meta">{completedTasks} done</span>
          </div>
        </div>
      </div>
    </header>
  );
}
