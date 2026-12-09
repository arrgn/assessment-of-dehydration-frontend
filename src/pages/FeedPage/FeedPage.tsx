import "./FeedPage.css";
import { useEffect, useRef } from "react";
import { Alert, Button } from "react-bootstrap";
import { useNavigate, useParams } from "react-router-dom";
import { ROUTES } from "../../Routes";
import { SignVideo } from "../../components/SignMedia/SignMedia";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { loadFeedSign, setSignLike } from "../../store/feedSlice";

export function FeedPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth.user);
  const { sign, error } = useAppSelector((state) => state.feed);
  const nextRoute = useRef<string | null>(null);

  useEffect(() => {
    if (nextRoute.current !== null && nextRoute.current === id) {
      nextRoute.current = null;
      return;
    }

    const parsedId = Number(id);
    const request = dispatch(
      loadFeedSign({
        id: Number.isSafeInteger(parsedId) ? parsedId : undefined,
      }),
    );
    return () => request.abort();
  }, [dispatch, id, user]);

  const handleNext = async () => {
    if (!sign) return;
    const result = await dispatch(loadFeedSign({ id: sign.id, next: true }));
    if (!loadFeedSign.fulfilled.match(result) || !result.payload) return;

    const nextId = String(result.payload.id);
    if (nextId === id) return;
    nextRoute.current = nextId;
    void navigate(`${ROUTES.FEED}/${nextId}`);
  };

  return (
    <div className="screen screen--flush">
      {error && (
        <Alert variant="danger" className="feed-error">
          {error}
        </Alert>
      )}
      <article className="sign-card">
        <SignVideo
          key={sign?.id ?? "empty"}
          className="sign-video"
          src={sign?.vidSrc ?? ""}
          poster={sign?.imgSrc ?? ""}
        />

        <div className="sign-bottom">
          <div className="sign-info">
            {sign ? (
              <>
                <h2>{sign.title}</h2>
                <p>{sign.description}</p>
              </>
            ) : (
              !error && <h2>Лента пуста</h2>
            )}
          </div>

          <div className="sign-actions">
            {sign && (
              <div className="sign-tags">
                <span className="tag" title="Коэффициент обезвоживания">
                  <span>💧</span>
                  <span>{sign.dehydratingCoefficient ?? "—"}</span>
                </span>
                <span
                  className="tag"
                  title="Максимальный коэффициент обезвоживания"
                >
                  <span>🔺</span>
                  <span>{sign.maxDehydratingCoefficient}</span>
                </span>
              </div>
            )}

            {sign && (
              <Button
                className={`icon-btn heart${user && sign.isLiked ? " liked" : ""}`}
                disabled={!user}
                onClick={() =>
                  void dispatch(
                    setSignLike({ id: sign.id, like: sign.isLiked ? 0 : 1 }),
                  )
                }
                aria-label={sign.isLiked ? "Снять лайк" : "Поставить лайк"}
                aria-pressed={Boolean(user && sign.isLiked)}
                title={user ? undefined : "Войдите, чтобы ставить лайки"}
              >
                <svg viewBox="0 0 24 24" width="22" height="22">
                  <path d="M12 21s-8-5.5-8-11a5 5 0 0110-1 5 5 0 0110 1c0 5.5-8 11-8 11z" />
                </svg>
              </Button>
            )}

            <Button
              className="icon-btn arrow"
              onClick={handleNext}
              disabled={!sign}
              aria-label="Следующая запись"
              title="Следующая запись"
            >
              <svg viewBox="0 0 24 24" width="22" height="22">
                <path d="M12 5v14M5 12l7 7 7-7" />
              </svg>
            </Button>
          </div>
        </div>
      </article>
    </div>
  );
}
