import { lazy, Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router";
import "./App.css";
import { EnvironmentBadge } from "./components/EnvironmentBadge";

const EldoraPage = lazy(() => import("./pages/EldoraPage"));
const GsapLandingPage = lazy(() => import("./pages/GsapLandingPage"));

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <Suspense fallback={<div className="route-loading">Loading…</div>}>
              <GsapLandingPage />
            </Suspense>
          }
        />
        <Route
          path="/eldora"
          element={
            <Suspense fallback={<div className="route-loading">Loading…</div>}>
              <EldoraPage />
            </Suspense>
          }
        />
      </Routes>
      <EnvironmentBadge />
    </BrowserRouter>
  );
}

export default App;
