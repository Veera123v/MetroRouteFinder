import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import RouteFinder from "./pages/RouteFinder";
import Stations from "./pages/Stations";
import Lines from "./pages/Lines";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<RouteFinder />} />
        <Route path="/stations" element={<Stations />} />
        <Route path="/lines" element={<Lines />} />
      </Routes>
    </BrowserRouter>
  );
}
