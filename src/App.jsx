// Import Main Dependencies
import React from "react";
import {
  BrowserRouter,
  createBrowserRouter,
  RouterProvider,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";

// Import of main pages & components for the whole website
import Login from "./pages/auth/Login";
import Contact from "./pages/public/Contact";
import Home from "./pages/public/Home";
import Error from "./pages/public/Error";
import About from "./pages/public/About";
import Package from "./pages/public/Package";
import Portfolio from "./pages/public/Portfolio";
import Booking from "./pages/public/Booking";
import Admin from "./pages/admin/Admin";

// Import minor components
import ScrollToTop from "./components/common/ScrollToTop";
import ProtectedAdminRoute from "./components/common/ProtectedRoute";
import ChatWidget from "./components/common/ChatWidget";
import { ToastProvider } from "./components/common/Toast";
import { ConfirmProvider } from "./components/common/ConfirmDialog";
import { BACKEND_ENABLED, BOOKING_FALLBACK_URL } from "./lib/config";

// Without a backend, booking links go to Facebook instead of a broken form.
function BookingFallback() {
  React.useEffect(() => {
    window.location.replace(BOOKING_FALLBACK_URL);
  }, []);
  return null;
}

// Shows the floating chat widget on public pages only - it's an FAQ/info
// helper for visitors, not something admins need while managing the site.
function ChatWidgetGate() {
  const location = useLocation();
  if (!BACKEND_ENABLED || location.pathname.startsWith("/admin")) return null;
  return <ChatWidget />;
}

// Main App
function App() {
  return (
    <ToastProvider>
      <ConfirmProvider>
      <BrowserRouter>
        {" "}
        {/* Imported */}
        <ScrollToTop />{" "}
        {/* Custom component for scrolling to top whenever swtiching pages  */}
        <Routes>
          {" "}
          {/* Container component that manages the following route definitions */}
          <Route path={"/"} element={<Home />} />
          <Route path={"/home"} element={<Home />} />
          <Route path={"/contact"} element={<Contact />} />
          <Route path={"/portfolio"} element={<Portfolio />} />
          <Route path={"/packages"} element={<Package />} />
          <Route path={"/about"} element={<About />} />
          <Route path={"/booking"} element={BACKEND_ENABLED ? <Booking /> : <BookingFallback />} />
          {BACKEND_ENABLED && <Route path={"/login"} element={<Login />} />}
          {/* Protected Admin Route */}
          <Route
            path="/admin"
            element={
              <ProtectedAdminRoute>
                {" "}
                {/* Custom Component that checks if a user is authorized to access the child components */}
                <Admin />
              </ProtectedAdminRoute>
            }
          />
          {/* Error route that catches any URLs that the website does not have (Fallback)*/}
          <Route path={"*"} element={<Error />} />
        </Routes>
        <ChatWidgetGate />
      </BrowserRouter>
      </ConfirmProvider>
    </ToastProvider>
  );
}

export default App;
