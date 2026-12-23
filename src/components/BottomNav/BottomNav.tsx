import "./BottomNav.css";
import type { ReactNode } from "react";
import { Nav } from "react-bootstrap";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { apiErrorMessage } from "../../api";
import { signFilterParams } from "../../modules/signFilters";
import { logout } from "../../modules/usersApi";
import { ROUTES, ROUTE_LABELS, type RouteKeyType } from "../../Routes";
import {
  authFailed,
  authStarted,
  logoutSucceeded,
} from "../../store/authSlice";
import { useAppDispatch, useAppSelector } from "../../store/hooks";

const ICONS: Record<RouteKeyType, ReactNode> = {
  FEED: <path d="M3 10l9-7 9 7v10a2 2 0 01-2 2h-4v-6H9v6H5a2 2 0 01-2-2z" />,
  ADD: <path d="M12 5v14M5 12h14" />,
  SIGNS: (
    <>
      <rect x="3" y="3" width="7" height="7" />
      <rect x="14" y="3" width="7" height="7" />
      <rect x="3" y="14" width="7" height="7" />
      <rect x="14" y="14" width="7" height="7" />
    </>
  ),
  LOGIN: (
    <path d="M15 3h4a2 2 0 012 2v14a2 2 0 01-2 2h-4M10 17l5-5-5-5M15 12H3" />
  ),
};

const ROUTE_KEYS = ["FEED", "ADD", "SIGNS", "LOGIN"] as const;

export function BottomNav() {
  const user = useAppSelector((state) => state.auth.user);
  const filters = useAppSelector((state) => state.signs.appliedFilters);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const handleLogout = async () => {
    dispatch(authStarted());
    try {
      await logout();
      dispatch(logoutSucceeded());
      void navigate(pathname === ROUTES.SIGNS ? ROUTES.SIGNS : ROUTES.FEED, {
        replace: true,
      });
    } catch (error) {
      dispatch(authFailed(apiErrorMessage(error)));
    }
  };

  return (
    <Nav as="nav" className="bottom-nav" aria-label="Основное меню">
      {ROUTE_KEYS.map((key) => {
        const icon = (
          <svg viewBox="0 0 24 24" aria-hidden="true">
            {ICONS[key]}
          </svg>
        );
        const label = ROUTE_LABELS[key];
        if (key === "LOGIN" && user) {
          return (
            <button
              key={key}
              type="button"
              className="nav-btn nav-btn--label"
              onClick={handleLogout}
            >
              {icon}
              <span>Выход</span>
            </button>
          );
        }
        if (key === "ADD" && !user) {
          return (
            <button
              key={key}
              type="button"
              className="nav-btn disabled"
              aria-label={label}
              title="Войдите, чтобы добавить услугу"
              disabled
            >
              {icon}
            </button>
          );
        }
        return (
          <Nav.Link
            key={key}
            as={NavLink}
            to={{
              pathname: ROUTES[key],
              search:
                key === "SIGNS" ? signFilterParams(filters).toString() : "",
            }}
            className={
              key === "LOGIN" ? "nav-btn nav-btn--label" : "nav-btn"
            }
            aria-label={label}
            title={label}
          >
            {icon}
            {key === "LOGIN" && <span>{label}</span>}
          </Nav.Link>
        );
      })}
    </Nav>
  );
}
