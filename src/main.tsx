import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import App from "./App";
import "./index.css";

import { ArmyListPage } from "./pages/ArmyListPage";
import { EntryPage } from "./pages/EntryPage";
import { RulesPage } from "./pages/RulesPage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <ArmyListPage /> },
      { path: "entry/:entryId", element: <EntryPage /> },
      { path: "rules", element: <RulesPage /> },
    ],
  },
]);

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>,
);
