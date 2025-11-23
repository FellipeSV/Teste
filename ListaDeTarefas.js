import { useContext } from "react";
import { TarefasContext } from "../context/TarefasContext";
import Tarefa from "./Tarefa.js";

function ListaDeTarefas() {
  const { state } = useContext(TarefasContext);

  let tarefasFiltradas = state.tarefas;

  if (state.filtro === "concluidas") {
    tarefasFiltradas = tarefasFiltradas.filter((t) => t.concluida);
  } else if (state.filtro === "pendentes") {
    tarefasFiltradas = tarefasFiltradas.filter((t) => !t.concluida);
  }

  return (
    <div style={{ marginTop: 20 }}>
      {tarefasFiltradas.map((t) => (
        <Tarefa key={t.id} tarefa={t} />
      ))}
    </div>
  );
}

export default ListaDeTarefas;