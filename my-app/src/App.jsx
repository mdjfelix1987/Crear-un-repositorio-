import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./Pages/Home";
import Autos from "./Pages/Autos";
import Contacto from "./Pages/Contacto";
import AutoDetail from "./Pages/AutoDetail";

function App() {
  return (
    <Router>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/autos" element={<Autos />} />
        <Route path="/contacto" element={<Contacto />} />
        <Route path="/auto/:id" element={<AutoDetail />} />
      </Routes>
    </Router>
  );
}

export default App;
