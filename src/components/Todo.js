import { Card, Grid, TextField } from '@mui/material';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import CheckIcon from '@mui/icons-material/Check';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import DeleteOutlineOutlinedIcon from '@mui/icons-material/DeleteOutlineOutlined';
import { useContext, useState } from 'react';
import {
  todoContext,
  useTodos,
  useTodosDispatch,
} from '../contexts/todoContext';
import { useSnackBar } from '../contexts/snackBarContext';

export default function Todo({ todo, handleDelete, handleUpdate }) {
  const dispatch = useTodosDispatch();
  const { showHideSnackBar } = useSnackBar();

  function handleCheckClicking() {
    dispatch({ type: 'check', payload: todo });
    showHideSnackBar('Task Checked Successfully');
  }
  return (
    <Card
      className="todo-card"
      sx={{
        minWidth: 275,
        textAlign: 'initial',
        backgroundColor: '#060679',
        color: '#fff',
        marginTop: '20px',
      }}
    >
      <CardContent>
        <Grid container style={{ display: 'flex', alignItems: 'center' }}>
          <Grid
            size={4}
            display="flex"
            justifyContent="space-between"
            alignItems="center"
          >
            <IconButton
              className="btn-icons"
              style={{
                backgroundColor: '#fff',
                border: '2px solid red',
                color: 'red',
              }}
              size="large"
              onClick={() => handleDelete(todo)}
            >
              <DeleteOutlineOutlinedIcon />
            </IconButton>
            <IconButton
              className="btn-icons"
              style={{
                backgroundColor: '#fff',
                border: '2px solid blue',
                color: 'blue',
              }}
              size="large"
              onClick={() => handleUpdate(todo)}
            >
              <EditOutlinedIcon />
            </IconButton>
            <IconButton
              className="btn-icons"
              style={{
                backgroundColor: todo.isCompleted ? 'green' : '#fff',
                border: '2px solid green',
                color: todo.isCompleted ? '#fff' : 'green',
              }}
              size="large"
              onClick={handleCheckClicking}
            >
              <CheckIcon />
            </IconButton>
          </Grid>
          <Grid size={8} style={{ textAlign: 'right' }}>
            <Typography
              variant="h4"
              style={{
                textDecoration: todo.isCompleted ? 'line-through' : 'none',
              }}
            >
              {todo.title}
            </Typography>
            <Typography variant="h5">{todo.details}</Typography>
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  );
}
