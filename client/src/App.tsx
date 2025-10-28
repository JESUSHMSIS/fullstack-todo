import TaskForm from "./components/Taskform";
import TaskList from "./components/Tasklist";
function App() {
  return (
    <div className="max-w-2xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Todo RTK + Mongo</h1>
      <TaskForm />
      <TaskList />
    </div>
  );
}

export default App;
