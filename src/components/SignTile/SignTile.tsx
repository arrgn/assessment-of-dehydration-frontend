import "./SignTile.css";
import { Card } from "react-bootstrap";
import { Link } from "react-router-dom";
import { ROUTES } from "../../Routes";
import { SignImage } from "../SignMedia/SignMedia";

interface Props {
  id: number;
  title: string;
  imgSrc: string;
  dehydratingCoefficient: number | null;
  likesCount: number;
  onDelete?: () => void;
}

export function SignTile({
  id,
  title,
  imgSrc,
  dehydratingCoefficient,
  likesCount,
  onDelete,
}: Props) {
  return (
    <Card className="tile">
      <Link to={`${ROUTES.FEED}/${id}`} className="tile-link">
        <div className="tile-img">
          <SignImage className="tile-img-el" src={imgSrc} />
          <div className="tile-badges">
            <span className="tile-badge" title="Коэффициент обезвоживания">
              💧 {dehydratingCoefficient ?? "—"}
            </span>
            <span className="tile-badge like" title="Лайки">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 21s-8-5.5-8-11a5 5 0 0110-1 5 5 0 0110 1c0 5.5-8 11-8 11z" />
              </svg>
              {likesCount}
            </span>
          </div>
        </div>
        <Card.Body className="tile-title">{title}</Card.Body>
      </Link>
      {onDelete && (
        <button
          type="button"
          className="tile-badge tile-delete"
          onClick={onDelete}
          aria-label={`Удалить услугу «${title}»`}
          title="Удалить"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3" />
          </svg>
        </button>
      )}
    </Card>
  );
}
