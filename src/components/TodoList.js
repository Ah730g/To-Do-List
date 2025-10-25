import Container from '@mui/material/Container';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import { Divider } from '@mui/material';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import Todo from './Todo';
import { Button } from '@mui/material';
import { TextField } from '@mui/material';
import { Grid } from '@mui/material';
import { useEffect, useMemo, useState } from 'react';
import { useTodos, useTodosDispatch } from '../contexts/todoContext';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import { useSnackBar } from '../contexts/snackBarContext';

export default function TodoList() {
  const todos = useTodos();
  const dispatch = useTodosDispatch();
  const { showHideSnackBar } = useSnackBar();
  const [titleInput, setTitleInput] = useState('');
  const [displayTaskType, setDisplayTaskType] = useState('all');
  const [deleteDialog, setDeleteDialog] = useState(false);
  const [updateDialog, setUpdateDialog] = useState(false);
  const [toDo, setToDo] = useState(null);
  const [updateInput, setUpdateInput] = useState({
    title: '',
    details: '',
  });

  // Handleres
  function handlegDeleteDialog(toDo) {
    setDeleteDialog(!deleteDialog);
    setToDo(toDo);
  }
  function handleDeletingTask() {
    dispatch({ type: 'delete', payload: toDo });
    setDeleteDialog(false);
    showHideSnackBar('Task Deleted Successfuly');
  }
  function handleUpdateDialog(toDo) {
    setUpdateDialog(!updateDialog);
    setToDo(toDo);
    setUpdateInput({ title: toDo.title, details: toDo.details });
  }
  function handleUpdateTask() {
    dispatch({
      type: 'update',
      payload: {
        id: toDo.id,
        title: updateInput.title,
        details: updateInput.details,
      },
    });
    setUpdateDialog(false);
    showHideSnackBar('Task Updated Successfuly');
  }
  function handleAddingTask() {
    dispatch({ type: 'add', payload: { title: titleInput } });
    setTitleInput('');
    showHideSnackBar('Task Added Successfuly');
  }
  function handleDisplayTaskTypeChange(e) {
    setDisplayTaskType(e.target.value);
  }
  useEffect(() => {
    dispatch({ type: 'fetch' });
  }, []);

  //filter the data
  const completed = useMemo(() => {
    return todos.filter((t) => {
      return t.isCompleted;
    });
  }, [todos]);
  const uncompleted = useMemo(() => {
    return todos.filter((t) => {
      return !t.isCompleted;
    });
  }, [todos]);
  let newTodos = todos;
  if (displayTaskType == 'completed') newTodos = completed;
  else if (displayTaskType == 'uncompleted') newTodos = uncompleted;

  const todosList = newTodos.map((t) => {
    return (
      <Todo
        key={t.id}
        todo={t}
        handleDelete={handlegDeleteDialog}
        handleUpdate={handleUpdateDialog}
      />
    );
  });

  return (
    <>
      {/* Start Delete Task */}
      <Dialog
        open={deleteDialog}
        onClose={handlegDeleteDialog}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title">
          {'Are you sure you want to delete this task ? '}
        </DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-description">
            Once you delete this task you can not retrieve it.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handlegDeleteDialog}>Cancel</Button>
          <Button onClick={handleDeletingTask} autoFocus>
            Delete
          </Button>
        </DialogActions>
      </Dialog>
      {/* End Delete Task */}

      {/* Start Update Task */}
      <Dialog
        open={updateDialog}
        onClose={handleUpdateDialog}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title">{'Update Task'}</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            margin="dense"
            id="name"
            label="Task Title"
            fullWidth
            variant="standard"
            value={updateInput.title}
            onChange={(e) => {
              setUpdateInput({ ...updateInput, title: e.target.value });
            }}
          />
          <TextField
            autoFocus
            margin="dense"
            id="name"
            label="Details"
            fullWidth
            variant="standard"
            value={updateInput.details}
            onChange={(e) => {
              setUpdateInput({ ...updateInput, details: e.target.value });
            }}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleUpdateDialog}>Cancel</Button>
          <Button onClick={handleUpdateTask} autoFocus>
            Update
          </Button>
        </DialogActions>
      </Dialog>
      {/* End Update Task */}

      <Container maxWidth="sm">
        <Card
          sx={{ minWidth: 275 }}
          style={{
            maxHeight: '80vh',
            overflow: 'scroll',
            position: 'relative',
          }}
        >
          <CardContent>
            <Typography variant="h1" style={{ fontWeight: 'bold' }}>
              My Tasks
            </Typography>
            <Divider />
            <ToggleButtonGroup
              color="primary"
              value={displayTaskType}
              exclusive
              onChange={handleDisplayTaskTypeChange}
              aria-label="text alignment"
              style={{ marginTop: '20px' }}
            >
              <ToggleButton value="all" aria-label="left aligned">
                All
              </ToggleButton>
              <ToggleButton value="completed" aria-label="centered">
                Completed
              </ToggleButton>
              <ToggleButton value="uncompleted" aria-label="right aligned">
                Uncompleted
              </ToggleButton>
            </ToggleButtonGroup>

            {/* Start To Do Component */}
            {todosList}
            {/* End To Do Component */}

            {/* Start Adding Task */}
            <Grid
              container
              spacing={2}
              style={{
                marginTop: '20px',
              }}
            >
              <Grid size={4}>
                <Button
                  variant="contained"
                  style={{ width: '100%', height: '100%' }}
                  onClick={handleAddingTask}
                  disabled={titleInput.length == 0}
                >
                  Add
                </Button>
              </Grid>
              <Grid size={8}>
                <TextField
                  label="Task Title"
                  variant="outlined"
                  style={{ width: '100%' }}
                  value={titleInput}
                  onChange={(e) => {
                    setTitleInput(e.target.value);
                  }}
                />
              </Grid>
            </Grid>
            {/* End Adding Task */}
          </CardContent>
        </Card>
      </Container>
    </>
  );
}
