import { ChevronRightIcon, DeleteIcon, TrashIcon } from "lucide-react";
import { useNavigate } from "react-router-dom";

function Tasks(props) {
  const navigate = useNavigate();

  function onSeeDetailsClick(task) {
    const query = new URLSearchParams({
      title: task.title,
      description: task.description,
    }).toString();
    navigate(`/tasks?${query}`);
  }

  return (
    <ul className="space-y-4 p-6 bg-slate-200 rounded-md shadow">
      {props.tasks.map((tasks) => (
        <li key={tasks.id} className="flex gap-2 ">
          <button
            onClick={() => props.onTaskClick(tasks.id)}
            className={`text-left bg-slate-400 text-white p-2 rounded-md w-full
          ${tasks.completed && "line-through"}`}
          >
            {tasks.title}
          </button>
          <button
            onClick={() => onSeeDetailsClick(tasks)}
            className="cursor-pointer bg-slate-400 p-2 rounded-md text-white"
          >
            <ChevronRightIcon />
          </button>
          <button
            onClick={() => props.onTrashClick(tasks.id)}
            className="cursor-pointer bg-slate-400 p-2 rounded-md text-white"
          >
            <TrashIcon />
          </button>
        </li>
      ))}
    </ul>
  );
}
export default Tasks;
