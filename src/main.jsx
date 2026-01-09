// import React from "react";
// import ReactDOM from "react-dom/client";
// import Register from "./pages/Register";
// import Login from "./pages/Login";
// import { store } from "./app/store";
// import App from "./App";

// import './index.css';
 
// ReactDOM.createRoot(document.getElementById("root")).render(
//  <React.StrictMode>
//     <Register /> {/* directly render your Register page */}
//     <Login />
//   </React.StrictMode>
// );

import React from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";
 
createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);