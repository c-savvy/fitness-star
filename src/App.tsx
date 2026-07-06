import { BrowserRouter, Routes, Route } from "react-router-dom";

import { Home } from "./pages/Home";
import { TrainersPage } from "./pages/TrainersPage/TrainersPage";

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

      </Routes>
    </BrowserRouter>
  );
}

export default App;