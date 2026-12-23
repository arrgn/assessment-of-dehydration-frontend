import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { AppLayout } from "./AppLayout";
import { ROUTES } from "./Routes";
import { AddPage } from "./pages/AddPage/AddPage";
import { FeedPage } from "./pages/FeedPage/FeedPage";
import { LoginPage } from "./pages/LoginPage/LoginPage";
import { SignsPage } from "./pages/SignsPage/SignsPage";
import { useAppSelector } from "./store/hooks";

function App() {
  const user = useAppSelector((state) => state.auth.user);

  return (
    <BrowserRouter
      basename={import.meta.env.BASE_URL.replace(/\/$/, "") || "/"}
    >
      <Routes>
        <Route element={<AppLayout />}>
          <Route path={ROUTES.FEED} element={<FeedPage />} />
          <Route path={`${ROUTES.FEED}/:id`} element={<FeedPage />} />
          <Route path={ROUTES.SIGNS} element={<SignsPage />} />
          <Route
            path={ROUTES.LOGIN}
            element={
              user ? <Navigate to={ROUTES.FEED} replace /> : <LoginPage />
            }
          />
          <Route
            path={ROUTES.ADD}
            element={
              user ? <AddPage /> : <Navigate to={ROUTES.LOGIN} replace />
            }
          />
          <Route path="*" element={<Navigate to={ROUTES.FEED} replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
