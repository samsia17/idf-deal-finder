import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App";
import { initTracking } from "./lib/tracking";
import "./index.css";

initTracking();

const el = document.getElementById("root");
const app = (
  <StrictMode>
    <App path={window.location.pathname} />
  </StrictMode>
);

// Production pages are prerendered (scripts/prerender.js): hydrate them. Dev server: render.
if (el.firstElementChild) hydrateRoot(el, app);
else createRoot(el).render(app);
