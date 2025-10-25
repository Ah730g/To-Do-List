import { createContext, useState, useContext } from 'react';
import SnackBar from '../components/SnackBar';

export const snackBarContext = createContext([]);
export default function SnackBarProvider({ children }) {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState('');

  function showHideSnackBar(message) {
    setOpen(true);
    setTimeout(() => {
      setOpen(false);
    }, 2000);
    setMessage(message);
  }

  return (
    <snackBarContext.Provider value={{ showHideSnackBar }}>
      <SnackBar open={open} message={message} />
      {children}
    </snackBarContext.Provider>
  );
}
export const useSnackBar = () => useContext(snackBarContext);
