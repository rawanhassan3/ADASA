import "./index.css";
import Layout from "./pages/Layout";
import Home from "./pages/Home";
import Blogs from "./pages/Blogs";
import About from "./pages/About";
import Notfound from "./pages/Notfound";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

export default function App() {
  const router = createBrowserRouter([
    {
      path: "/",element: <Layout />,children: [
        { index: true, element: <Home /> },
        { path: "blogs", element: <Blogs /> },
        { path: "about", element: <About /> },
        { path: "*", element: <Notfound /> },
      ],
      
      
    },
  ]);

  return (
    <div style={{ backgroundColor: "black", color: "white", minHeight: "100vh" }}>
      <RouterProvider router={router} />
    </div>
  );
}
