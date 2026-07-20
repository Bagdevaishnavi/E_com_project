import { BrowserRouter } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import AppRoutes from "./routes/AppRoutes";
import Navbar from "./components/navbar";

function App() {
  return (
    <BrowserRouter>
      <Navbar/>
      <AppRoutes />
      <ToastContainer position="top-right" />
    </BrowserRouter>
  );
}

export default App;