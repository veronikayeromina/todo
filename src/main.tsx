import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { ToastContainer } from "react-toastify";
import { TodoListProvider } from "./providers/TodoList/index.tsx";
import App from "./App.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <TodoListProvider>
      <App />
    </TodoListProvider>
    <ToastContainer />
  </StrictMode>,
);
