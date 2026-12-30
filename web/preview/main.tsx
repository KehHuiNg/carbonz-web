// A preview of sections that are not live. Nothing here is part of the published site.
import { StrictMode, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { createPortal } from "react-dom";
import { QueryClient } from "@tanstack/react-query";
import { RouterProvider, createMemoryHistory, createRouter } from "@tanstack/react-router";
import { routeTree } from "@/routeTree.gen";
import "@/styles.css";
import { FreeCheckSection, PriceSection } from "./NewSections";

const router = createRouter({ routeTree, context: { queryClient: new QueryClient() }, history: createMemoryHistory({ initialEntries: ["/"] }) });

// Only the homepage is in this preview, so links to other pages stay here.
document.addEventListener("click", (event) => {
  const link = (event.target as Element).closest?.("a[href]");
  const href = link?.getAttribute("href");
  if (!href || href.startsWith("#")) return;
  event.preventDefault();
  event.stopPropagation();
  if (href.startsWith("/download")) document.getElementById("free-check")?.scrollIntoView({ behavior: "smooth" });
}, true);

function NewSections() {
  const [slot, setSlot] = useState<HTMLElement | null>(null);
  useEffect(() => {
    const place = () => {
      const after = document.querySelector('section[aria-labelledby="how-title"]');
      if (!after) return false;
      const element = document.createElement("div");
      after.after(element);
      setSlot(element);
      return true;
    };
    if (place()) return;
    const observer = new MutationObserver(() => { if (place()) observer.disconnect(); });
    observer.observe(document.body, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, []);
  return slot ? createPortal(<><FreeCheckSection /><PriceSection /></>, slot) : null;
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <p className="bg-blue-soft px-6 py-3 text-center text-body-s text-blue-ink">
      Preview, not live. New here: <a href="#free-check" className="font-semibold underline">the free check</a> and <a href="#price" className="font-semibold underline">the price</a>. The form sends and saves nothing.
    </p>
    <RouterProvider router={router as never} />
    <NewSections />
  </StrictMode>,
);
