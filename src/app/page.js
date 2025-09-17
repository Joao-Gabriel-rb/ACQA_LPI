'use client';

import { useState, useEffect } from 'react';
import { TasksProvider, useTasks } from './TasksContext';
import ListaDeTarefas from './ListaDeTarefas';

function AppContent() {
  const { setTasks, filter, setFilter } = useTasks();
  const [newTask, setNewTask] = useState('');

  const fetchTasks = async () => {
    try {
      const response = await fetch('http://localhost:3001/tasks');
      const data = await response.json();
      setTasks(data);
    } catch (error) {
      console.error('Erro ao buscar tarefas:', error);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const addTask = async () => {
    if (!newTask.trim()) return;
    await fetch('http://localhost:3001/tasks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ task: newTask }),
    });
    setNewTask('');
    fetchTasks();
  };

  return (
    <div>
      <h1>To-Do List</h1>

      
      <input
        type="text"
        value={newTask}
        onChange={(e) => setNewTask(e.target.value)}
      />
      <button onClick={addTask}>Adicionar Tarefa</button>

      
      <div style={{ marginTop: '10px' }}>
        <button onClick={() => setFilter('all')}>Todas</button>
        <button onClick={() => setFilter('done')}>Concluídas</button>
        <button onClick={() => setFilter('pending')}>Pendentes</button>
      </div>

      
      <ListaDeTarefas />
    </div>
  );
}

export default function App() {
  return (
    <TasksProvider>
      <AppContent />
    </TasksProvider>
  );
}
