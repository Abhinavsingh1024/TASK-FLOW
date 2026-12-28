import { useEffect, useId, useRef, useState } from 'react';
import { Check, Pencil, Trash2, X } from 'lucide-react';
import type { Task } from '../types/task';

interface TaskItemProps {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, title: string) => void;
}

export function TaskItem({ task, onToggle, onDelete, onEdit }: TaskItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [draftTitle, setDraftTitle] = useState(task.title);
  const [editError, setEditError] = useState('');

  const checkboxId = useId();
  const editErrorId = useId();
  const editInputRef = useRef<HTMLInputElement>(null);
  const titleButtonRef = useRef<HTMLButtonElement>(null);
  const skipBlurSaveRef = useRef(false);

  useEffect(() => {
    if (isEditing) {
      const input = editInputRef.current;
      if (input) {
        input.focus();
        const length = input.value.length;
        input.setSelectionRange(length, length);
      }
    }
  }, [isEditing]);

  const startEditing = () => {
    skipBlurSaveRef.current = false;
    setDraftTitle(task.title);
    setEditError('');
    setIsEditing(true);
  };

  const cancelEditing = () => {
    skipBlurSaveRef.current = true;
    setDraftTitle(task.title);
    setEditError('');
    setIsEditing(false);
    requestAnimationFrame(() => {
      titleButtonRef.current?.focus();
    });
  };

  const commitEdit = () => {
    const trimmed = draftTitle.trim();
    if (!trimmed) {
      setEditError('Task title cannot be empty.');
      editInputRef.current?.focus();
      return false;
    }

    if (trimmed !== task.title) {
      onEdit(task.id, trimmed);
    }

    setEditError('');
    setIsEditing(false);
    return true;
  };

  const handleEditKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      if (event.nativeEvent.isComposing) {
        return;
      }
      event.preventDefault();
      if (commitEdit()) {
        requestAnimationFrame(() => {
          titleButtonRef.current?.focus();
        });
      }
    } else if (event.key === 'Escape') {
      event.preventDefault();
      cancelEditing();
    }
  };

  const handleEditBlur = () => {
    if (skipBlurSaveRef.current) {
      skipBlurSaveRef.current = false;
      return;
    }

    const trimmed = draftTitle.trim();
    if (!trimmed) {
      setDraftTitle(task.title);
      setEditError('');
      setIsEditing(false);
      return;
    }

    if (trimmed !== task.title) {
      onEdit(task.id, trimmed);
    }
    setEditError('');
    setIsEditing(false);
  };

  return (
    <li className={`task-item ${task.completed ? 'is-completed' : ''}`}>
      <div className="task-item-main">
        <label htmlFor={checkboxId} className="task-checkbox-label">
          <input
            id={checkboxId}
            type="checkbox"
            className="task-checkbox"
            checked={task.completed}
            onChange={() => onToggle(task.id)}
          />
          <span className="visually-hidden">
            {task.completed
              ? `Mark "${task.title}" as active`
              : `Mark "${task.title}" as completed`}
          </span>
        </label>

        {isEditing ? (
          <div className="task-edit-wrap">
            <input
              ref={editInputRef}
              type="text"
              className={`task-edit-input ${editError ? 'has-error' : ''}`}
              value={draftTitle}
              onChange={(event) => {
                setDraftTitle(event.target.value);
                if (editError && event.target.value.trim().length > 0) {
                  setEditError('');
                }
              }}
              onKeyDown={handleEditKeyDown}
              onBlur={handleEditBlur}
              maxLength={200}
              aria-label={`Edit title for "${task.title}"`}
              aria-invalid={editError ? 'true' : undefined}
              aria-describedby={editError ? editErrorId : undefined}
            />
            {editError && (
              <p id={editErrorId} className="task-edit-error" role="alert">
                {editError}
              </p>
            )}
          </div>
        ) : (
          <button
            ref={titleButtonRef}
            type="button"
            className="task-title-trigger"
            onClick={startEditing}
            aria-label={`Edit task: ${task.title}`}
          >
            <span className="task-title-text">{task.title}</span>
          </button>
        )}
      </div>

      <div className="task-actions">
        {isEditing ? (
          <>
            <button
              type="button"
              className="task-icon-btn is-confirm"
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => {
                if (commitEdit()) {
                  requestAnimationFrame(() => {
                    titleButtonRef.current?.focus();
                  });
                }
              }}
              aria-label="Save task title"
            >
              <Check size={16} strokeWidth={2.25} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="task-icon-btn"
              onMouseDown={(event) => event.preventDefault()}
              onClick={cancelEditing}
              aria-label="Cancel editing"
            >
              <X size={16} strokeWidth={2.25} aria-hidden="true" />
            </button>
          </>
        ) : (
          <>
            <button
              type="button"
              className="task-icon-btn"
              onClick={startEditing}
              aria-label={`Edit "${task.title}"`}
            >
              <Pencil size={16} strokeWidth={2} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="task-icon-btn is-danger"
              onClick={() => onDelete(task.id)}
              aria-label={`Delete "${task.title}"`}
            >
              <Trash2 size={16} strokeWidth={2} aria-hidden="true" />
            </button>
          </>
        )}
      </div>
    </li>
  );
}
