import { useEffect, useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
// import "./App.css";
import { Outlet, Route, Routes } from "react-router-dom";
import router, { adminRoute } from "./routers";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import LoginPage from "./pages/auth/login";
import { ProtectedRoute } from "./utils/protected_route";
import AdminLayout from "./layouts/admin_layout";
import { useSelector } from "react-redux";

function App() {
  /**
   *
   * @param {import('./routers').RouterType[]} route
   * @returns
   */
  const renderRouter = (route = router) => {
    return route.map((rou) => {
      if (Array.isArray(rou.children) && rou.children.length) {
        return <Route>{renderRouter(rou.children)}</Route>;
      }

      return <Route path={rou.path} element={rou.component} id={rou.name} />;
    });
  };

  const globalState = useSelector((state) => state);
  useEffect(() => {
    console.log(globalState);
  }, [globalState]);

  return (
    <>
      <Routes>
        <Route
          key="home page"
          path="/"
          element={
            <div>
              <Navbar />
              <div>
                <Outlet />
              </div>
              <Footer />
            </div>
          }
        >
          {renderRouter()}
        </Route>
        <Route path="/admin-wp" key="admin route">
          <Route
            path="/admin-wp/login"
            key="admin login route"
            element={<LoginPage />}
          />
          <Route
            path="/admin-wp/"
            key="admin route root"
            element={<ProtectedRoute element={<AdminLayout />} />}
          >
            {renderRouter(adminRoute)}
          </Route>
        </Route>
      </Routes>
    </>
  );
}

export default App;
