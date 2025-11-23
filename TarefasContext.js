import { createContext, useReducer } from "react";

export const TarefasContext = createContext();

const estadoInicial = {
  tarefas: [],
  filtro: "todas",
};

function tarefasReducer(state, action) {
  switch (action.type) {
    case "ADICIONAR":
      return {
        ...state,
        tarefas: [...state.tarefas, action.payload],
      };

    case "TOGGLE":
      return {
        ...state,
        tarefas: state.tarefas.map((tarefa) =>
          tarefa.id === action.payload
            ? { ...tarefa, concluida: !tarefa.concluida }
            : tarefa
        ),
      };

    case "FILTRO":
      return {
        ...state,
        filtro: action.payload,
      };

    default:
      return state;
  }
}

export function TarefasProvider({ children }) {
  const [state, dispatch] = useReducer(tarefasReducer, estadoInicial);

  return (
    <TarefasContext.Provider value={{ state, dispatch }}>
      {children}
    </TarefasContext.Provider>
  );
}