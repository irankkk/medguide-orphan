import { HashRouter, Routes, Route } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import MenuPage from "./pages/MenuPage";
import DiseasesPage from "./pages/DiseasesPage";
import DiseaseDetailPage from "./pages/DiseaseDetailPage";
import PillsPage from "./pages/PillsPage";
import SpecialistsPage from "./pages/SpecialistsPage";

export default function App() {
  return (
    <HashRouter>
      <div className="app-container">
        <div className="mobile-frame" style={{ position: "relative", overflow: "hidden" }}>
          <Routes>
            
            <Route path="/" element={<LoginPage />} />
            
            <Route path="/menu" element={<MenuPage />} />
            <Route path="/diseases" element={<DiseasesPage />} />
            <Route path="/disease/:id" element={<DiseaseDetailPage />} /> 
            <Route path="/pills" element={<PillsPage />} />
            <Route path="/specialists" element={<SpecialistsPage />} />
          </Routes>
        </div>
      </div>
    </HashRouter>
  );
}

