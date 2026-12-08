import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import App from "./App";

export { routes, resolveRoute } from "./routes";

/** Used at build time by scripts/prerender.js to write static HTML for every route. */
export function render(path) {
  return renderToString(
    <StrictMode>
      <App path={path} />
    </StrictMode>
  );
}
