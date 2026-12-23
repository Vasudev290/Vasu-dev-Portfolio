import "./App.css";
import { Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing";
import SmoothScroll from "./utils/SmoothScroll";
import Elevate from "./pages/Elevate";
import Zentra from "./pages/Zentra";
import SmartEdLabs from "./pages/SmartEdLabs";
import Amata from "./pages/Amata";
import NewsART24 from "./pages/NewsART24";
import ProjectDetail from "./pages/ProjectDetail";
import FitBharat from "./pages/FitBharat";
import Cursor from "./components/Cursor";
import { TransitionProvider } from "./components/PageTransition";

function App() {
  return (
    <SmoothScroll>
      <Cursor />
      <TransitionProvider>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/fitbharat" element={<FitBharat />} />
          <Route path="/smartedlabs" element={<SmartEdLabs />} />
          <Route path="/amata" element={<Amata />} />
          <Route path="/newsart24" element={<NewsART24 />} />
          <Route path="/elevate" element={<Elevate />} />
          <Route path="/zentra" element={<Zentra />} />
          <Route path="/:id" element={<ProjectDetail />} />
        </Routes>
      </TransitionProvider>
    </SmoothScroll>
  );
}

export default App;
