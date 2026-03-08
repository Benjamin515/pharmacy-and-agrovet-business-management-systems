import { createBrowserRouter } from "react-router";
import { RootLayout } from "./components/RootLayout";
import { HomePage } from "./components/HomePage";
import { PharmacySystem } from "./components/PharmacySystem";
import { AgrovetSystem } from "./components/AgrovetSystem";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      { index: true, Component: HomePage },
      { path: "pharmacy", Component: PharmacySystem },
      { path: "agrovet", Component: AgrovetSystem },
    ],
  },
]);
