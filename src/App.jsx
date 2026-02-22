import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Report from "./pages/Report";
import Admin from "./pages/Admin";
import Login from "./pages/Login";
import Profile from "./pages/Profile";
import waterPointsData from "./Data/waterPoints";

function App() {
  const [waterPoints, setWaterPoints] = useState(waterPointsData);
  const [isAdmin, setIsAdmin] = useState(false);

  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route
            path="/"
            element={<Home waterPoints={waterPoints} />}
          />

          <Route
            path="/report/:id"
            element={
              <Report
                waterPoints={waterPoints}
                setWaterPoints={setWaterPoints}
              />
            }
          />

          <Route
            path="/login"
            element={<Login setIsAdmin={setIsAdmin} />}
          />

          <Route
            path="/admin"
            element={
              isAdmin ? (
                <Admin
                  waterPoints={waterPoints}
                  setWaterPoints={setWaterPoints}
                />
              ) : (
                <Navigate to="/login" />
              )
            }
          />

          <Route path="/profile" element={<Profile />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
