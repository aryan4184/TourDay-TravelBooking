import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

// Import pages (use PascalCase)
import Home from "../pages/Home";
import Tours from "../pages/Tours";
import ToursDetail from "../pages/TourDetails";
import Login from "../pages/Login";
import Register from "../pages/Register";
import SearchResult from "../pages/SearchResultList";

const Routers = () => {
  return (
    <Routes>
      {/* Redirect '/' to '/home' */}
      <Route path="/" element={<Navigate to="/home" />} />

      {/* Pages */}
      <Route path="/home" element={<Home />} />
      <Route path="/tours" element={<Tours />} />
      <Route path="/tours/:id" element={<ToursDetail />} /> {/* dynamic detail page */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/search" element={<SearchResult />} />

      {/* Fallback for 404 */}
      <Route path="*" element={<h1>404 - Page Not Found</h1>} />
    </Routes>
  );
};

export default Routers;