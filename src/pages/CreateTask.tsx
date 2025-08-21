import { useTasks } from '../context/TaskContext';
import { TaskForm } from '../components/TaskForm';
import type { Task } from '../types/task';
import { useNavigate } from 'react-router-dom';


export const CreateTask = () => {
  const { addTask } = useTasks();
  const navigate = useNavigate();

  const handleSubmit = (task: Task) => {
    console.log('Submitting task:', task);
    addTask(task);
    navigate('/dashboard');
  };

  return <TaskForm onSubmit={handleSubmit} />;
};