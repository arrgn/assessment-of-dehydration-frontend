import { useEffect, useState } from "react";
import { SignImage, SignVideo } from "../../components/SignMedia/SignMedia";
import { MINIO_URL } from "../../modules/media";

const media = {
  video: {
    label: "Видео",
    accept: ".mp4,.webm,.mov",
    defaultSrc: MINIO_URL + "thirst.mp4",
  },
  image: {
    label: "Фото",
    accept: ".jpg,.jpeg,.png,.webp,.gif",
    defaultSrc: MINIO_URL + "thirst.jpg",
  },
};

interface Props {
  kind: keyof typeof media;
  savedSrc?: string;
  poster?: string;
}

export function AddMedia({
  kind,
  savedSrc,
  poster = media.image.defaultSrc,
}: Props) {
  const { label, accept, defaultSrc } = media[kind];
  const [previewUrl, setPreviewUrl] = useState("");

  useEffect(() => {
    if (!previewUrl) return;
    return () => URL.revokeObjectURL(previewUrl);
  }, [previewUrl]);

  const src = previewUrl || savedSrc || defaultSrc;
  const preview =
    kind === "video" ? (
      <SignVideo
        src={src}
        poster={previewUrl ? "" : poster}
        className="add-media-preview"
        autoPlay={false}
      />
    ) : (
      <SignImage src={src} className="add-media-preview" />
    );

  if (savedSrc !== undefined) {
    return (
      <div className="add-media-row">
        <span>{label}</span>
        {preview}
      </div>
    );
  }

  return (
    <label className="add-media-row add-media-picker">
      <input
        name={kind}
        type="file"
        accept={accept}
        required
        onChange={(event) => {
          const file = event.currentTarget.files?.[0];
          setPreviewUrl(file ? URL.createObjectURL(file) : "");
        }}
      />
      <span>{label}</span>
      {preview}
      <span className="add-media-plus" aria-hidden="true">
        <svg viewBox="0 0 24 24">
          <path d="M12 5v14M5 12h14" />
        </svg>
      </span>
    </label>
  );
}
