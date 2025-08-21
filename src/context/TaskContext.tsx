import React, { createContext, useContext, useEffect, useState } from 'react';
import type { Task } from '../types/task';


interface TaskContextType {
  tasks: Task[];
  addTask: (task: Task) => void;
  updateTask: (task: Task) => void;
  deleteTask: (id: string) => void;
}

const LOCAL_STORAGE_KEY = 'tasks';
export const TaskContext = createContext<TaskContextType | undefined>(undefined);

export const TaskProvider = ({ children }: { children: React.ReactNode }) => {
  const [tasks, setTasks] = useState<Task[]>([]);

  // Hydrate from localStorage
  useEffect(() => {
    const stored = localStorage.getItem('LOCAL_STORAGE_KEY');
    if (stored) {
      try {
        setTasks(JSON.parse(stored));
      } catch {
        console.warn('Failed to parse stored tasks');
      }
    }
  }, []);

  // Persist to localStorage
  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (task: Task) => {
    console.log('Adding task:', task);
    setTasks(prev => [...prev, task]);
  };

  const updateTask = (updated: Task) =>
    setTasks(prev => prev.map(t => (t.id === updated.id ? updated : t)));

  const deleteTask = (id: string) =>
    setTasks(prev => prev.filter(task => task.id !== id));

  return (
    <TaskContext.Provider value={{ tasks, addTask, updateTask, deleteTask }}>
      {children}
    </TaskContext.Provider>
  );
};

export const useTasks = () => {
  const context = useContext(TaskContext);
  if (!context) throw new Error('useTasks must be used within TaskProvider');
  return context;
};
