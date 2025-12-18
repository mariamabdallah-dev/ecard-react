import "./App.css";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import CardPage from "./CardPage";
import NotFound from "./NotFound";
// import cards from "./data/cards.json";

export default function App() {
  // const firstId = cards?.[0]?.id ?? 1;

  return (
    <BrowserRouter>
      <Routes>
        {/* <Route path="/" element={<Navigate to={`/p/${firstId}`} replace />} /> */}

        <Route path="/p/:id" element={<CardPage />} />

 
        <Route path="/not-found" element={<NotFound />} />

      
        <Route path="*" element={<Navigate to="/not-found" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
