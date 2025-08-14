import { createBrowserRouter } from "react-router";

import { Main } from "./layout";
import { HomePage, Page } from "./pages";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Main />,
    children: [
      { index: true, element: <HomePage /> },
      {
        path: "home",
        element: <HomePage />,
      },
      {
        path: "page",
        element: <Page />,
      },
    ],
  },
]);
