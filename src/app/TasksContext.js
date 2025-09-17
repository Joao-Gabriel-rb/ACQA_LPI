import { createContext, useContext, useState } from 'react';

const TasksContext = createContext();

export const useTasks = () => useContext(TasksContext);

export const TasksProvider = ({ children }) => {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState('all'); // all, done, pending

  return (
    <TasksContext.Provider value={{ tasks, setTasks, filter, setFilter }}>
      {children}
    </TasksContext.Provider>
  );
};
