import { useParams } from 'react-router-dom';
import { useTasks } from '../context/TaskContext';
import { TaskForm } from '../components/TaskForm';
import { useNavigate } from 'react-router-dom';

export const EditTask = () => {
  const { id } = useParams();
  const { tasks, updateTask } = useTasks();
  const task = tasks.find(t => t.id === id);
  const navigate = useNavigate();


  if (!task) return <p>Task not found</p>;
  navigate('/dashboard');

  return <TaskForm initial={task} onSubmit={updateTask} />;
};