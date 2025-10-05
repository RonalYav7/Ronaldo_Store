import { Route, Routes } from "react-router-dom";
import React from "react";
import Navbar from "./Navbar";
import HomePage from "./HomePage";   
import AboutPage from "./AboutPage";  

const ConnectRouter = () => {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
      </Routes>
    </div>
  );
};

export default ConnectRouter;
