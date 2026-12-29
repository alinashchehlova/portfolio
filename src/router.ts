import { createBrowserRouter } from "react-router";

export default createBrowserRouter([
  {
    path: "/",
    lazy: () => import("./layout"),
    loader: () => import("./loader"),
    children: [
      {
        index: true,
        lazy: () => import("./pages"),
      },
    ],
  },
]);
