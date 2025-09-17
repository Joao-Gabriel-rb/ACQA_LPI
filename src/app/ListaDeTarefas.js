import { useTasks } from './TasksContext';
import Tarefa from './Tarefa';

export default function ListaDeTarefas() {
  const { tasks, filter } = useTasks();

  const filteredTasks = tasks.filter((task) => {
    if (filter === 'all') return true;
    if (filter === 'done') return task.done;
    if (filter === 'pending') return !task.done;
  });

  return (
    <ul>
      {filteredTasks.map((task) => (
        <Tarefa key={task.id} task={task} />
      ))}
    </ul>
  );
}
