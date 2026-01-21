import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import MiscProjects from "./pages/MiscProjects";
import Epilogged from "./pages/Epilogged";
import Gooey from "./pages/Gooey";

export default function App() {
  return (
    <Router basename={import.meta.env.BASE_URL}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/project/misc" element={<MiscProjects />} />
        <Route path="/project/epilogged" element={<Epilogged />} />
        <Route path="/project/gooey" element={<Gooey />} />
      </Routes>
    </Router>
  );
}
