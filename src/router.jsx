import { createBrowserRouter, createRoutesFromElements, Route } from "react-router";

import App from "./App";
import Home from "./components/home/Home";
import About from "./components/about/About";

import { Outlet } from "react-router";

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<><Outlet /></>}>
      <Route  path="/" element={<Home />} />
      <Route  path="home" element={<Home />} />
      <Route path="about" element={<About />} />
    </Route>
  )
);

export default router;