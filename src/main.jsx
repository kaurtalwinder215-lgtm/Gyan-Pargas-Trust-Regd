import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom"; // ✅ import Router, Routes, Route
import "./index.css";
import Gurpargas from "./Gurpargas.jsx";
import Event from "./Event.jsx"; // ✅ import Event.jsx
import Practice4 from "./Practice4.jsx";
import Practice5 from "./Practice5.jsx";
import Show from "./Show.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Router>
      <Routes>
        <Route path="/" element={<Gurpargas />} />
        <Route path="/event" element={<Event/>} />
        <Route path="/practice" element={<Practice4/>}/>
        <Route path="/practicess" element={<Practice5/>}/>
        <Route path="/show" element={<Show/>}/>
      </Routes>
    </Router>
  </StrictMode>
);
