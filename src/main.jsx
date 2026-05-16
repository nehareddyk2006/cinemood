// main.jsx

import React from "react"
import ReactDOM from "react-dom/client"
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
} from "react-router-dom"

import { AnimatePresence } from "framer-motion"

import App from "./App"
import GetStarted from "./GetStarted"
import Concierge from "./Concierge"

import "./index.css"

function AnimatedRoutes() {

  const location = useLocation()

  return (
    <AnimatePresence mode="wait">

      <Routes location={location} key={location.pathname}>

        <Route
          path="/"
          element={<App />}
        />

        <Route
          path="/get-started"
          element={<GetStarted />}
        />
        <Route
  path="/concierge"
  element={<Concierge />}
/>

      </Routes>

    </AnimatePresence>
  )
}

ReactDOM.createRoot(document.getElementById("root")).render(

  <BrowserRouter>
    <AnimatedRoutes />
  </BrowserRouter>

)