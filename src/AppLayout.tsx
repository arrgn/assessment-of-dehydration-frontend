import { Alert, Spinner } from "react-bootstrap";
import { Outlet } from "react-router-dom";
import { BottomNav } from "./components/BottomNav/BottomNav";
import { clearAuthError } from "./store/authSlice";
import { useAppDispatch, useAppSelector } from "./store/hooks";

export function AppLayout() {
  const dispatch = useAppDispatch();
  const { user, error } = useAppSelector((state) => state.auth);
  const busy = useAppSelector(
    (state) =>
      state.auth.pending ||
      state.signs.requestId !== null ||
      state.signs.deleting ||
      state.feed.requestId !== null ||
      state.draft.requestId !== null,
  );

  return (
    <div className="phone" aria-busy={busy}>
      <div className="phone-content" inert={busy}>
        {user && error && (
          <Alert
            variant="danger"
            dismissible
            onClose={() => dispatch(clearAuthError())}
          >
            {error}
          </Alert>
        )}
        <Outlet />
        <BottomNav />
      </div>
      {busy && (
        <div className="request-overlay" role="status">
          <Spinner animation="border" aria-hidden="true" />
          <span className="visually-hidden">Выполняется запрос</span>
        </div>
      )}
    </div>
  );
}
