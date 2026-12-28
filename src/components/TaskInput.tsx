import { useId, useRef, useState } from 'react';
import { Plus } from 'lucide-react';

interface TaskInputProps {
  onAddTask: (title: string) => void;
}

export function TaskInput({ onAddTask }: TaskInputProps) {
  const [title, setTitle] = useState('');
  const [error, setError] = useState('');
  const inputId = useId();
  const errorId = useId();
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedTitle = title.trim();
    if (!trimmedTitle) {
      setError('Please enter a task title before adding.');
      inputRef.current?.focus();
      return;
    }

    onAddTask(trimmedTitle);
    setTitle('');
    setError('');
    inputRef.current?.focus();
  };

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setTitle(event.target.value);
    if (error && event.target.value.trim().length > 0) {
      setError('');
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter' && event.nativeEvent.isComposing) {
      event.preventDefault();
    }
  };

  return (
    <form
      className="task-input-form"
      onSubmit={handleSubmit}
      aria-label="Add a new task"
      noValidate
    >
      <div className="task-input-row">
        <label htmlFor={inputId} className="visually-hidden">
          Task title
        </label>
        <input
          ref={inputRef}
          id={inputId}
          name="taskTitle"
          type="text"
          className={`task-input ${error ? 'has-error' : ''}`}
          placeholder="What needs to get done?"
          value={title}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          maxLength={200}
          enterKeyHint="done"
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={error ? errorId : undefined}
        />
        <button type="submit" className="task-add-btn">
          <Plus size={18} strokeWidth={2.25} aria-hidden="true" />
          <span>Add Task</span>
        </button>
      </div>

      {error && (
        <p id={errorId} className="task-input-error" role="alert">
          {error}
        </p>
      )}
    </form>
  );
}
