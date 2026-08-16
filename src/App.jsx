import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Login from "./Components/Login";
import Header from "./Components/Header";
import Home from "./Components/Home";

import "./App.css";

function App() {
  return (
    <Router>
      <Header />

      <Routes>
        {/* Login Page */}
        <Route path="/" element={<Login />} />

        {/* Home Page */}
        <Route path="/home" element={<Home />} />
      </Routes>
    </Router>
  );
}

export default App;