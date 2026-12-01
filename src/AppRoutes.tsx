import { Navigate, Route, Routes } from "react-router";
import Layout from "./layout/Layout";
import HomePage from "./pages/HomePage";
import AuthCallBackPage from "./pages/AuthCallBackPage";
import UserProfilePage from "./pages/UserProfilePage";
import MisObrasPage from "./pages/MisObrasPage";
import MisColeccionesPage from "./pages/MisColeccionesPage";
import MisComprasPage from "./pages/MisComprasPage";
import ProtectedRoute from "./auth/ProtectedRoute";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./queryClient";

const AppRoutes = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <Routes>
        <Route
          path="/"
          element={
            <Layout showHero={true}>
              <HomePage />
            </Layout>
          }
        />
        <Route path="/auth-callback" element={<AuthCallBackPage />} />

        {/* Protección de rutas */}
        <Route element={<ProtectedRoute />}>
          <Route
            path="/user-profile"
            element={
              <Layout>
                <UserProfilePage />
              </Layout>
            }
          />
          <Route
            path="/mis-obras"
            element={
              <Layout>
                <MisObrasPage />
              </Layout>
            }
          />
          <Route
            path="/mis-colecciones"
            element={
              <Layout>
                <MisColeccionesPage />
              </Layout>
            }
          />
          <Route
            path="/mis-compras"
            element={
              <Layout>
                <MisComprasPage />
              </Layout>
            }
          />
        </Route>

        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </QueryClientProvider>
  );
};

export default AppRoutes;