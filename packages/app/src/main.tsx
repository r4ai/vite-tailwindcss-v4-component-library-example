import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import "./global.css"
import { App } from "./app.tsx"

// biome-ignore lint/style/noNonNullAssertion: #root must exists
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
