import { lazy, Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router";
import "./styles/App.css";
import { EnvironmentBadge } from "./components/EnvironmentBadge";
import eldoraLogo from "@/assets/images/eldora-logo.svg";

const EldoraPage = lazy(() => import("./pages/EldoraPage"));
const GsapLandingPage = lazy(() => import("./pages/GsapLandingPage/index"));
const HelpPage = lazy(() => import("./pages/HelpPage"));
const WaitlistPage = lazy(() => import("./pages/WaitlistPage"));

function RouteLoading() {
  return (
    <main className="route-loading" role="status" aria-label="Đang tải trang">
      <span className="route-loading__sr-only">Đang tải trang…</span>
      <div className="route-loading__brand" aria-hidden="true">
        <img src={eldoraLogo} alt="" />
        <span className="route-loading__spinner" />
      </div>
    </main>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/waitlist"
          element={
            <Suspense fallback={<RouteLoading />}>
              <WaitlistPage />
            </Suspense>
          }
        />
        <Route
          path="/"
          element={
            <Suspense fallback={<RouteLoading />}>
              <GsapLandingPage />
            </Suspense>
          }
        />
        <Route
          path="/eldora"
          element={
            <Suspense fallback={<RouteLoading />}>
              <EldoraPage />
            </Suspense>
          }
        />
        <Route
          path="/help"
          element={
            <Suspense fallback={<RouteLoading />}>
              <HelpPage />
            </Suspense>
          }
        />
      </Routes>
      <EnvironmentBadge />
    </BrowserRouter>
  );
}

export default App;
