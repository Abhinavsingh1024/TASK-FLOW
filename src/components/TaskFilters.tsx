import type { TaskCounts, TaskFilter } from '../types/task';

interface TaskFiltersProps {
  activeFilter: TaskFilter;
  counts: TaskCounts;
  onFilterChange: (filter: TaskFilter) => void;
}

const FILTER_OPTIONS: ReadonlyArray<{ value: TaskFilter; label: string }> = [
  { value: 'all', label: 'All' },
  { value: 'active', label: 'Active' },
  { value: 'done', label: 'Done' },
];

export function TaskFilters({
  activeFilter,
  counts,
  onFilterChange,
}: TaskFiltersProps) {
  return (
    <div className="task-filters" role="group" aria-label="Filter tasks by status">
      {FILTER_OPTIONS.map((option) => {
        const isSelected = activeFilter === option.value;
        return (
          <button
            key={option.value}
            type="button"
            className={`filter-btn ${isSelected ? 'is-active' : ''}`}
            aria-pressed={isSelected}
            onClick={() => onFilterChange(option.value)}
          >
            <span>{option.label}</span>
            <span className="filter-count">{counts[option.value]}</span>
          </button>
        );
      })}
    </div>
  );
}
