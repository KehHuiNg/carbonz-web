// A preview of a fuller homepage. Nothing here is part of the published site.
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider, createMemoryHistory, createRootRoute, createRouter } from "@tanstack/react-router";
import "@/styles.css";
import { FullHome } from "./FullHome";

const root = createRootRoute({ component: FullHome, notFoundComponent: FullHome });
const router = createRouter({ routeTree: root, history: createMemoryHistory({ initialEntries: ["/"] }) });

// Only the homepage is in this preview, so links to other pages stay here.
document.addEventListener("click", (event) => {
  const href = (event.target as Element).closest?.("a[href]")?.getAttribute("href");
  if (!href || (href.startsWith("#") && href !== "#")) return;
  event.preventDefault();
  event.stopPropagation();
}, true);

createRoot(document.getElementById("root")!).render(<StrictMode><RouterProvider router={router as never} /></StrictMode>);
