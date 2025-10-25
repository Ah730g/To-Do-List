import { v4 as uuidv4 } from 'uuid';
export default function todoReducer(currentTodoState, action) {
  switch (action.type) {
    case 'add': {
      const newTask = {
        id: uuidv4(),
        title: action.payload.title,
        details: '',
        isCompleted: false,
      };
      const newTodos = [...currentTodoState, newTask];
      localStorage.setItem('todos', JSON.stringify(newTodos));
      return newTodos;
    }
    case 'delete': {
      const newTodos = currentTodoState.filter((t) => {
        return t.id != action.payload.id;
      });
      localStorage.setItem('todos', JSON.stringify(newTodos));
      return newTodos;
    }
    case 'update': {
      const newTodos = currentTodoState.map((t) => {
        if (t.id == action.payload.id) {
          return {
            ...t,
            title: action.payload.title,
            details: action.payload.details,
          };
        }
        return t;
      });
      localStorage.setItem('todos', JSON.stringify(newTodos));
      return newTodos;
    }
    case 'check': {
      const newTodos = currentTodoState.map((t) => {
        if (t.id === action.payload.id) {
          return { ...t, isCompleted: !action.payload.isCompleted };
        }
        return t;
      });
      localStorage.setItem('todos', JSON.stringify(newTodos));
      return newTodos;
    }
    case 'fetch': {
      //   console.log(JSON.parse(localStorage.getItem('todos')));
      const value = JSON.parse(localStorage.getItem('todos'));
      return value ? value : [];
    }
    default: {
      return currentTodoState;
    }
  }
}
