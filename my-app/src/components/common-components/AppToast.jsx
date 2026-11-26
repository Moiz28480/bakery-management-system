/* eslint-disable react-refresh/only-export-components */
import { ToastContainer, Zoom, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default function AppToast(props) {
  return (
    <ToastContainer
      position="top-right"
      autoClose={5000}
      hideProgressBar={false}
      newestOnTop={false}
      closeOnClick={false}
      rtl={false}
      pauseOnFocusLoss
      draggable
      pauseOnHover
      theme="dark"
      transition={Zoom}
      {...props}
    />
  );
}

export const showToast = (type = 'info', message = '') => {
  const notify = toast[type] || toast.info;
  notify(message);
};

