import "./App.css";
import { Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing";
import SmoothScroll from "./utils/SmoothScroll";
import Elevate from "./pages/Elevate";
import Zentra from "./pages/Zentra";
import SmartEdLabs from "./pages/SmartEdLabs";
import Amata from "./pages/Amata";
import ProjectDetail from "./pages/ProjectDetail";
import Cursor from "./components/Cursor";
import { TransitionProvider } from "./components/PageTransition";

function App() {
  return (
    <SmoothScroll>
      <Cursor />
      <TransitionProvider>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/smartedlabs" element={<SmartEdLabs />} />
          <Route path="/amata" element={<Amata />} />
          <Route path="/elevate" element={<Elevate />} />
          <Route path="/zentra" element={<Zentra />} />
          <Route path="/:id" element={<ProjectDetail />} />
        </Routes>
      </TransitionProvider>
    </SmoothScroll>
  );
}

export default App;
