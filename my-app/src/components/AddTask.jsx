import { useState } from "react";

function AddTask({ onAddClick }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  return (
    <div className="space-y-4 p-6 bg-slate-200 rounded-md shadow flex flex-col mt-6 mb-6">
      <input
        type="text"
        placeholder="Digite o título da tarefa"
        className="w-full p-2 border border-slate-300 rounded-md outline-slate-400"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
      />
      <input
        type="text"
        placeholder="Digite a descrição da tarefa"
        className="w-full p-2 border border-slate-300 rounded-md outline-slate-400"
        value={description}
        onChange={(event) => setDescription(event.target.value)}
      />
      <button
        onClick={() => {
          if (!title.trim() || !description.trim()) {
            return alert("Por favor, preencha todos os campos.");
          }
          onAddClick(title, description.trim());
          setTitle("");
          setDescription("");
        }}
        className="bg-slate-500 text-white px-4 py-2 rounded-md font-medium cursor-pointer"
      >
        Adicionar
      </button>
    </div>
  );
}
export default AddTask;
