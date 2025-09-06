import { useContext } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { UserContext } from "./context/UserContext";
import Layout from "./components/Layout";

import Login from "./pages/Login";

import Product from "./pages/Product";
import User from "./pages/User";
import Favorite from "./pages/Favorite";
import About from "./pages/About";
import Test from "./pages/Test";

function App() {
  const { user } = useContext(UserContext);
  
  return (
    <Router>
      <Routes>
        {/* Login page */}
        <Route
          path="/"
          element={user ? <Navigate to="/about" /> : <Login />}
        />

        {/* API page */}
        <Route
          path="/api"
          element={user ? <Layout><Product /></Layout> : <Navigate to="/" />}
        />

        {/* Protected pages */}
        <Route
          path="/product"
          element={user ? <Layout><Product /></Layout> : <Navigate to="/" />}
        />
        <Route
          path="/user"
          element={user ? <Layout><User /></Layout> : <Navigate to="/" />}
        />
        <Route
          path="/favorite"
          element={user ? <Layout><Favorite /></Layout> : <Navigate to="/" />}
        />
        <Route
          path="/about"
          element={user ? <Layout><About /></Layout> : <Navigate to="/" />}
        />
        <Route
          path="/test"
          element={user ? <Layout><Test /></Layout> : <Navigate to="/" />}
        />
      </Routes>
    </Router>
  );
}

export default App;
