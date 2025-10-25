import './App.css';
import TodoList from './components/TodoList';
import { createTheme, ThemeProvider } from '@mui/material';
import SnackBarProvider from './contexts/snackBarContext';
import ToDoProvider from './contexts/todoContext';
// import ButtonGroup from '@mui/material/ButtonGroup';
const theme = createTheme({
  palette: {
    primary: {
      main: '#f50057',
    },
  },
  typography: {
    fontFamily: 'alexandria',
  },
});
function App() {
  return (
    <div
      className="App"
      style={{
        width: '100wh',
        height: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <SnackBarProvider>
        <ToDoProvider>
          <ThemeProvider theme={theme}>
            <TodoList />
          </ThemeProvider>
        </ToDoProvider>
      </SnackBarProvider>
    </div>
  );
}

export default App;
