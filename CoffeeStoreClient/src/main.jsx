import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

import { createBrowserRouter, RouterProvider } from "react-router";
import Home from "./Components/Home.jsx";
import AddCoffee from "./Components/AddCoffee.jsx";
import UpdateCoffee from "./Components/UpdateCoffee.jsx";
import Details from "./Components/Details.jsx";
import SingIn from "./Components/SingIn.jsx";
import SingUp from "./Components/SingUp.jsx";
import AuthProvider from "./context/AuthProvider.jsx";
import Profile from "./Components/Profile.jsx";
const router = createBrowserRouter([
  {
    path: "/",
    Component: App,
    children: [
      {
        index: true,
        loader: () => fetch("http://localhost:3000/coffee"),
        Component: Home,
      },
      {
        path: "/coffee/:id",
        Component: Details,
        loader: () => fetch(`http://localhost:3000/coffee`),
      },
      { path: "/addcoffee", Component: AddCoffee },
      {
        path: "/updatecoffee/:id",
        loader: ({ params }) =>
          fetch(`http://localhost:3000/coffee/${params.id}`),
        Component: UpdateCoffee,
      },
      {
        path: '/signin',
        Component: SingIn
      },
      {
        path: '/signUp',
        Component: SingUp
      },
      {
        path: '/profile',
        loader: () => fetch('http://localhost:3000/users'),
        Component: Profile
      },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </StrictMode>
);
