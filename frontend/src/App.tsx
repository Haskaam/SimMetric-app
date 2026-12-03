import "./App.css";
import DashboardLayout from "./components/DashboardLayout";
import { useTelemetry } from "./hooks/useTelemetry";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Telemetry from "./components/Telemetry";


function App() {
  const {telemetry} = useTelemetry();
  const snapshot = telemetry?.snapshot;

  return (
    <BrowserRouter>
    <Routes>
      <Route 
      path="/"
      element={
    <div className="dashboard">
      <DashboardLayout 
        snapshot={snapshot ?? null}
      />
    </div>
      }
      />
      <Route 
      path="/telemetry"
      element={<Telemetry snapshot={snapshot ?? null} />}
      />
    </Routes>
    </BrowserRouter>
  );
}

export default App;