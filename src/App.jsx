import Header from "./components/Header";
import Footer from "./components/Footer";
import { Routes, Route } from "react-router-dom";

import Home from "./pages/HomePage";
import GratitudeJournal from "./pages/GratitudeJournal";
import SuccessJournal from "./pages/SuccessJournal";
import ProductivityPlanner from "./pages/ProductivityPlanner";
import About from "./pages/About";

export default function App(){
  return (
    <div className="min-h-screen flex flex-col bg-pink-50">
      <Header />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/gratitude" element={<GratitudeJournal />} />
          <Route path="/success" element={<SuccessJournal />} />
          <Route path="/productivity" element={<ProductivityPlanner />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}