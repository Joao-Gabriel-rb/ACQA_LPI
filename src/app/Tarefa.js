import { useTasks } from './TasksContext';

export default function Tarefa({ task }) {
  const { setTasks } = useTasks();

  const markAsDone = async () => {
    try {
      await fetch(`http://localhost:3001/tasks/${task.id}`, { method: 'PATCH' });
      setTasks((prev) =>
        prev.map((t) => (t.id === task.id ? { ...t, done: true } : t))
      );
    } catch (error) {
      console.error('Erro ao marcar tarefa como feita:', error);
    }
  };

  return (
    <li style={{ margin: '5px 0' }}>
      <input
        type="checkbox"
        checked={task.done}
        onChange={markAsDone}
      />
      <span style={{ textDecoration: task.done ? 'line-through' : 'none', marginLeft: '8px' }}>
        {task.id} - {task.task}
      </span>
    </li>
  );
}
