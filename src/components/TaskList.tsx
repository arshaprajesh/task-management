
import { useTasks } from '../context/TaskContext';

export const TaskList = () => {
  const { tasks, deleteTask } = useTasks();

  if (tasks.length === 0) return <p>No tasks yet. Add one to get started!</p>;

  return (
    <ul>
      {tasks.map(task => (
        <li key={task.id}>
          <strong>{task.title}</strong> — {task.description}
          <button onClick={() => deleteTask(task.id)}>Delete</button>
        </li>
      ))}
    </ul>
  );
};