import { useState } from "react";
import { useAddTaskMutation } from "../store/taskApi";

const TaskForm = () => {
  const [title, setTitle] = useState("");
  const [addTask] = useAddTaskMutation();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    addTask({ title });
    setTitle("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 mb-4">
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="border px-2 py-1 flex-1"
        placeholder="Nueva tarea"
      />
      <button className="bg-blue-600 text-white px-4 py-1 rounded">
        Añadir
      </button>
    </form>
  );
};

export default TaskForm;
