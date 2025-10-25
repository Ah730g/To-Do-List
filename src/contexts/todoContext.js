import { createContext, useReducer, useContext } from 'react';
import todoReducer from '../reducers/todoReducer';

let todoContext = createContext([]);
let todoDispatchContext = createContext(null);

export default function ToDoProvider({ children }) {
  const [todos, dispatch] = useReducer(todoReducer, []);
  return (
    <todoContext.Provider value={todos}>
      <todoDispatchContext.Provider value={dispatch}>
        {children}
      </todoDispatchContext.Provider>
    </todoContext.Provider>
  );
}
export const useTodos = () => useContext(todoContext);
export const useTodosDispatch = () => useContext(todoDispatchContext);
