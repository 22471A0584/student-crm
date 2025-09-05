import { BrowserRouter, Routes, Route } from "react-router-dom";
import Sidebar from "./Components/Sidebar";
import Navbar from "./Components/Navbar";
import Dashboard from "./Pages/Dashboard";
import Students from "./Pages/Students";
import Employees from "./Pages/Employees";
import "./index.css";

export default function App() {
  return (
    <BrowserRouter>
      <div className="flex bg-gray-100 min-h-screen">
        {/* Fixed sidebar on the left */}
        <Sidebar />

        {/* Main area is pushed right by the sidebar width */}
        <div className="flex-1 flex flex-col ml-64">
          <Navbar />
          <main className="flex-1 p-6 overflow-y-auto">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/students" element={<Students />} />
              <Route path="/employees" element={<Employees />} />
            </Routes>
          </main>
        </div>
      </div>
    </BrowserRouter>
  );
}
