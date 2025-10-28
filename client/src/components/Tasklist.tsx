import {
  useGetTasksQuery,
  useToggleTaskMutation,
  useDeleteTaskMutation,
} from "../store/taskApi";

const TaskList = () => {
  const { data: tasks, isLoading, error } = useGetTasksQuery();
  const [toggleTask] = useToggleTaskMutation();
  const [deleteTask] = useDeleteTaskMutation();

  if (isLoading) return <p>Cargando…</p>;
  if (error) return <p>Error al cargar</p>;

  return (
    <ul className="space-y-2">
      {tasks?.map((t) => (
        <li key={t._id} className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={t.done}
            onChange={() => toggleTask({ id: t._id, done: !t.done })}
          />
          <span className={t.done ? "line-through" : ""}>{t.title}</span>
          <button
            onClick={() => deleteTask(t._id)}
            className="ml-auto text-red-600"
          >
            Borrar
          </button>
        </li>
      ))}
    </ul>
  );
};

export default TaskList;
