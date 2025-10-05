import React from "react";
import { BrowserRouter } from "react-router-dom";
import ConnectRouter from "./components/router/ConnectRouter";

function App() {
  return (
    <div className="App min-h-screen bg-gray-100">
      <BrowserRouter>
        <ConnectRouter />
      </BrowserRouter>
    </div>
  );
}

export default App;
