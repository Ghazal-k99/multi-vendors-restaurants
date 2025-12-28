import { AppRouterProvider } from "./routes/provider"
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";


import 'react-toastify/dist/ReactToastify.css'

function App() {

  return (
    <>
      <ToastContainer />
      <AppRouterProvider />
      <ToastContainer position="top-right" autoClose={3000} />
    </>
  )
}

export default App


