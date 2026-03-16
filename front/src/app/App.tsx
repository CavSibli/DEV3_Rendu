import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { LoginPage } from "../features/auth/ui/LoginPage";
import { RegisterPage } from "../features/auth/ui/RegisterPage";
import { EventsPage } from "../features/events/ui/EventsPage";
import { DashboardPageLazy } from "../features/dashboard/ui/DashboardPageLazy";
import { useAppSelector } from "../shared/hooks/useAppSelector";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { fetchCurrentUserThunk } from "../features/auth/store/auth.slice";
import type { AppDispatch } from "../store/store";

function PrivateRoute({ children }: { children: JSX.Element }) {
  const { isAuthenticated, sessionChecked } = useAppSelector((state) => state.auth);
  if (!sessionChecked) {
    return <p className="page-status">Chargement de la session...</p>;
  }
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

export function App() {
  const dispatch = useDispatch<AppDispatch>();
  const location = useLocation();

  useEffect(() => {
    void dispatch(fetchCurrentUserThunk());
  }, [dispatch]);

  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route
        path="/events"
        element={
          <PrivateRoute>
            <EventsPage />
          </PrivateRoute>
        }
      />
      <Route
        path="/dashboard"
        element={
          <PrivateRoute>
            <DashboardPageLazy />
          </PrivateRoute>
        }
      />
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

