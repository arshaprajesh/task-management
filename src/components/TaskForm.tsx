import { useState } from 'react';
import type{ Task } from '../types/task';
import 'bootstrap/dist/css/bootstrap.min.css';

interface Props {
  initial?: Partial<Task>;
  onSubmit: (task: Task) => void;
}

export const TaskForm = ({ initial = {}, onSubmit }: Props) => {
  const [title, setTitle] = useState(initial.title ?? '');
  const [description, setDescription] = useState(initial.description ?? '');
  const [dueDate, setDueDate] = useState(initial.dueDate ?? '');
  const [completed, setCompleted] = useState(initial.completed ?? false);

  const handleSubmit = () => {
    if (!title.trim()) return alert('Title is required');
    const task: Task = {
      id: initial.id ?? crypto.randomUUID(),
      title,
      description,
      dueDate,
      completed,
      ownerId: initial.ownerId ?? 'anonymous',
    };
    onSubmit(task);
  };

  return (
    <form onSubmit={e => { e.preventDefault(); handleSubmit(); }} className="p-4 border rounded shadow-sm bg-dark ">
      <div className="mb-3">
        <label className="form-label">Title</label>
        <input
          value={title}
          onChange={e => setTitle(e.target.value)}
          placeholder="Title"
          required
          className="form-control"
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Description</label>
        <textarea
          value={description}
          onChange={e => setDescription(e.target.value)}
          className="form-control"
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Due Date</label>
        <input
          type="date"
          value={dueDate}
          onChange={e => setDueDate(e.target.value)}
          className="form-control"
        />
      </div>

      <div className="form-check mb-3">
        <input
          type="checkbox"
          checked={completed}
          onChange={e => setCompleted(e.target.checked)}
          className="form-check-input"
          id="completedCheck"
        />
        <label className="form-check-label" htmlFor="completedCheck">
          Completed
        </label>
      </div>

      <button type="submit" className="btn btn-primary">Save</button>
    </form>
  );
};
