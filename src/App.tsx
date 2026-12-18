import { BrowserRouter, Routes, Route } from "react-router-dom";

import { Home } from "./pages/Home";
import { TrainersPage } from "./pages/TrainersPage/TrainersPage";
import { SchedulePage } from "./pages/SchedulePage/SchedulePage";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/trainers"
          element={<TrainersPage />}
        />

        <Route path="/schedule" element={<SchedulePage />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;