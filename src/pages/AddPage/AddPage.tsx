import "./AddPage.css";
import { useEffect, type SubmitEvent } from "react";
import { Alert, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "../../Routes";
import {
  createSignDraft,
  loadSignDraft,
  publishSignDraft,
} from "../../store/draftSlice";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { AddMedia } from "./AddMedia";

export function AddPage() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { draft, loaded, error } = useAppSelector((state) => state.draft);

  useEffect(() => {
    const request = dispatch(loadSignDraft());
    return () => request.abort();
  }, [dispatch]);

  const handleCreate = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const title = String(form.get("title") ?? "").trim();
    const image = form.get("image");
    const video = form.get("video");
    if (image instanceof File && video instanceof File) {
      void dispatch(createSignDraft({ title, image, video }));
    }
  };

  const handlePublish = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const result = await dispatch(
      publishSignDraft({
        title: String(form.get("title") ?? "").trim(),
        description: String(form.get("description") ?? "").trim(),
        dehydratingCoefficient: Number(form.get("dehydratingCoefficient")),
        maxDehydratingCoefficient: Number(
          form.get("maxDehydratingCoefficient"),
        ),
      }),
    );
    if (publishSignDraft.fulfilled.match(result)) {
      void navigate(`${ROUTES.FEED}/${result.payload.id}`);
    }
  };

  return (
    <section className="screen add-page">
      <h1 className="visually-hidden">Добавление услуги</h1>
      {error && (
        <Alert variant="danger">
          <div>{error}</div>
          <Button
            className="mt-2"
            size="sm"
            variant="outline-danger"
            onClick={() => void dispatch(loadSignDraft())}
          >
            Обновить черновик
          </Button>
        </Alert>
      )}
      {loaded && (
        <>
          <form
            id="add-form"
            className="add-form"
            key={draft?.id ?? "new"}
            onSubmit={draft ? handlePublish : handleCreate}
          >
            <AddMedia
              kind="video"
              savedSrc={draft?.vidSrc}
              poster={draft?.imgSrc}
            />
            <AddMedia kind="image" savedSrc={draft?.imgSrc} />
            <input
              className="add-input"
              name="title"
              placeholder="Название"
              aria-label="Название"
              defaultValue={draft?.title}
              maxLength={255}
              required
            />

            {draft && (
              <>
                <textarea
                  className="add-input add-textarea"
                  name="description"
                  placeholder="Краткая информация"
                  aria-label="Краткая информация"
                  defaultValue={draft.description ?? ""}
                  required
                />
                <input
                  className="add-input"
                  type="number"
                  name="dehydratingCoefficient"
                  placeholder="Коэффициент обезвоживания"
                  aria-label="Коэффициент обезвоживания"
                  defaultValue={draft.dehydratingCoefficient ?? undefined}
                  min={0}
                  max={32767}
                  step={1}
                  required
                />
                <input
                  className="add-input"
                  type="number"
                  name="maxDehydratingCoefficient"
                  placeholder="Максимальный коэффициент"
                  aria-label="Максимальный коэффициент"
                  defaultValue={draft.maxDehydratingCoefficient}
                  min={0}
                  max={32767}
                  step={1}
                  required
                />
              </>
            )}
          </form>

          <div className="add-bar">
            <button type="submit" form="add-form" className="add-submit">
              {draft ? "Опубликовать" : "Далее"}
            </button>
          </div>
        </>
      )}
    </section>
  );
}
