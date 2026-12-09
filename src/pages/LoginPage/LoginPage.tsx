import { Alert, Button, Form } from "react-bootstrap";
import type { SubmitEvent } from "react";
import { apiErrorMessage } from "../../api";
import { login } from "../../modules/usersApi";
import { authFailed, authStarted, loginSucceeded } from "../../store/authSlice";
import { useAppDispatch, useAppSelector } from "../../store/hooks";

export function LoginPage() {
  const dispatch = useAppDispatch();
  const error = useAppSelector((state) => state.auth.error);

  const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);

    dispatch(authStarted());
    try {
      const user = await login({
        login: String(form.get("login") ?? "").trim(),
        password: String(form.get("password") ?? ""),
      });
      dispatch(
        loginSucceeded({ id: user.id, login: user.login, name: user.name }),
      );
    } catch (error) {
      dispatch(authFailed(apiErrorMessage(error)));
    }
  };

  return (
    <section className="screen form-screen">
      <h1>Вход</h1>
      {error && <Alert variant="danger">{error}</Alert>}
      <Form onSubmit={handleSubmit}>
        <Form.Group controlId="login-name">
          <Form.Label>Логин</Form.Label>
          <Form.Control name="login" autoComplete="username" required />
        </Form.Group>
        <Form.Group controlId="login-password">
          <Form.Label>Пароль</Form.Label>
          <Form.Control
            type="password"
            name="password"
            autoComplete="current-password"
            required
          />
        </Form.Group>
        <Button type="submit">Войти</Button>
      </Form>
    </section>
  );
}
