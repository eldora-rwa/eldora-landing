import { BrowserRouter, Route, Routes } from "react-router";
import "./App.css";
import { EnvironmentBadge } from "./components/EnvironmentBadge";
import EldoraPage from "./pages/EldoraPage";
import LandingPageNew from "./pages/LandingPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPageNew />} />
        <Route path="/eldora" element={<EldoraPage />} />
      </Routes>
      <EnvironmentBadge />
    </BrowserRouter>
  );
}

export default App;
