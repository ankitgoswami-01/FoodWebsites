import { BrowserRouter } from "react-router-dom";
import AppRoutes from "./routes/AppRoutes";
import { MainProvider } from "./context/MainContext";

function App() {
  return (
    <BrowserRouter>
     <MainProvider>
      <AppRoutes />
      </MainProvider>
    </BrowserRouter>
  );
}

export default App;
