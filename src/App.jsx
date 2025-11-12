import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./Home";
import MenuInicio from "./pages/menuinicial/menuinicio.jsx";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Home" element={<Home />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
