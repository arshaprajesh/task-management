import { useEffect } from 'react';
import { useAuth0 } from '@auth0/auth0-react';
import { useTasks } from '../context/TaskContext';
import { Link } from 'react-router-dom';
import { TaskList } from '../components/TaskList';

export const Dashboard = () => {
  const { tasks, deleteTask } = useTasks();
  const { isAuthenticated, isLoading, user } = useAuth0();

  useEffect(() => {
    console.log('Auth0 status:', { isAuthenticated, isLoading, user });
  }, [isAuthenticated, isLoading, user]);

  return (
    <div className="d-flex justify-content-center align-items-start bg-light">
      <div className="w-100 bg-white rounded shadow" style={{ maxWidth: '700px', padding: '10rem' }}>
        <h2 className="mb-4 text-center">Task Dashboard</h2>
        <TaskList />
        <div className="text-end mb-3">
          <Link to="/create" className="btn btn-success">Create New Task</Link>
        </div>
  
        {tasks.length === 0 ? (
          <p>No tasks yet. <Link to="/create">Add one</Link>.</p>
        ) : (
          <ul className="list-group">
            {tasks.map(task => (
              <li key={task.id} className="list-group-item d-flex justify-content-between align-items-center">
                <div>
                  <Link to={`/task/${task.id}`} className="fw-bold text-decoration-none me-2">
                    {task.title}
                  </Link>
                  <Link to={`/edit/${task.id}`} className="btn btn-sm btn-outline-primary me-2">Edit</Link>
                  <button onClick={() => deleteTask(task.id)} className="btn btn-sm btn-outline-danger">Delete</button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
   }  