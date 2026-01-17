import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.scss";
import App from "./App.jsx";
import { createBrowserRouter, Router, RouterProvider } from "react-router";
import Home from "./Pages/Home/Home.jsx";
import Contact from "./Pages/Contact/Contact.jsx";

let router = createBrowserRouter([
  {
    path: "/",
    Component: Home,
  },
  {
    path: "/Contact",
    element: <Contact />,
  },
]);
createRoot(document.getElementById("root")).render(
  <RouterProvider router={router} />
);
