import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ListView from "./pages/ListView";
import DetailsView from "./pages/DetailsView";

function App() {
  return (
    <BrowserRouter basename="/mp2">
      <Routes>
        <Route path="/" element={<ListView />} />
        <Route path="/details/:id" element={<DetailsView />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
