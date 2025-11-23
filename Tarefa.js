import { useContext } from "react";
import { TarefasContext } from "../context/TarefasContext";

function Tarefa({ tarefa }) {
  const { dispatch } = useContext(TarefasContext);

  return (
    <div style={{ display: "flex", alignItems: "center", marginBottom: 10 }}>
      <input
        type="checkbox"
        checked={tarefa.concluida}
        onChange={() => dispatch({ type: "TOGGLE", payload: tarefa.id })}
        style={{ marginRight: 10 }}
      />
      <span
        style={{ textDecoration: tarefa.concluida ? "line-through" : "none" }}
      >
        {tarefa.texto}
      </span>
    </div>
  );
}

export default Tarefa;