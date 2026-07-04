import App from "./App.tsx";
import SearchPage from "./SearchPage.tsx";

import AnimeDetail from "./AnimeDetail.tsx";

import { createBrowserRouter, RouterProvider } from "react-router";
import { createRoot } from "react-dom/client";
import { StrictMode } from "react";

const router = createBrowserRouter([
  { path: "/", Component: App },
  { path: "/detail/:animeID", Component: AnimeDetail },
  { path: "/SearchResult/:keyword", Component: SearchPage },
]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
