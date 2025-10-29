import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import router from "./routes/index.jsx";
import { RouterProvider } from "react-router";
import { Provider } from "react-redux";
import { store } from "./store/index.js";
import CommonProvider from "./context/CommonProvider.jsx";

createRoot(document.getElementById("root")).render(
  <Provider store={store}>
    <CommonProvider>
      <RouterProvider router={router} />
    </CommonProvider>
  </Provider>
);
