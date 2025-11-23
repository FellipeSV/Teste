import { useContext, useState } from "react";
import { TarefasContext, TarefasProvider } from "./context/TarefasContext";

export function ListaDeTarefas() {
  const { state, dispatch } = useContext(TarefasContext);
  const { tarefas = [], filtro = "todas" } = state || {};

  const filtradas = tarefas.filter((t) => {
    if (filtro === "concluidas") return t.concluida;
    if (filtro === "pendentes") return !t.concluida;
    return true;
  });

  if (filtradas.length === 0) return <p>Nenhuma tarefa</p>;

  return (
    <ul>
      {filtradas.map((t) => (
        <li
          key={t.id}
          style={{
            display: "flex",
            alignItems: "center",
            textDecoration: t.concluida ? "line-through" : "none",
            marginBottom: 12,
          }}
        >
          <input
            type="checkbox"
            checked={t.concluida}
            onChange={() => dispatch({ type: "TOGGLE", payload: t.id })}
          />
          <span style={{ marginLeft: 10, marginRight: 10 }}>{t.texto}</span>
          <button onClick={() => dispatch({ type: "REMOVER", payload: t.id })}>
            Remover
          </button>
        </li>
      ))}
    </ul>
  );
}

function AppContent() {
  const { dispatch } = useContext(TarefasContext);
  const [novaTarefa, setNovaTarefa] = useState("");

  function adicionarTarefa(e) {
    if (e && e.preventDefault) e.preventDefault();
    if (novaTarefa.trim() === "") return;

    const tarefa = {
      id: Date.now(),
      texto: novaTarefa,
      concluida: false,
    };

    dispatch({ type: "ADICIONAR", payload: tarefa });
    setNovaTarefa("");
  }

  return (
    <div style={{ padding: 20 }}>
      <h1>Gerenciador de Tarefas</h1>

      <form onSubmit={adicionarTarefa} style={{ display: "flex", gap: 8 }}>
        <input
          type="text"
          placeholder="Digite uma tarefa..."
          value={novaTarefa}
          onChange={(e) => setNovaTarefa(e.target.value)}
        />
        <button type="submit">Adicionar tarefa</button>
      </form>

      <div style={{ marginTop: 20 }}>
        <button onClick={() => dispatch({ type: "FILTRO", payload: "todas" })}>
          Todas
        </button>

        <button
          onClick={() => dispatch({ type: "FILTRO", payload: "concluidas" })}
        >
          Concluídas
        </button>

        <button
          onClick={() => dispatch({ type: "FILTRO", payload: "pendentes" })}
        >
          Pendentes
        </button>
      </div>

      <ListaDeTarefas />
    </div>
  );
}

export default function App() {
  return (
    <TarefasProvider>
      <AppContent />
    </TarefasProvider>
  );
}