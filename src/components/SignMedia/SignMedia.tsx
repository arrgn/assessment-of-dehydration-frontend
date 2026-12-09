import { useState } from "react";
import { DEFAULT_IMAGE, mediaProxyUrl } from "../../modules/media";

interface ImageProps {
  src: string;
  className?: string;
  alt?: string;
}

export function SignImage({ src, className, alt = "" }: ImageProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  return (
    <img
      className={className}
      src={!src || failedSrc === src ? DEFAULT_IMAGE : mediaProxyUrl(src)}
      alt={alt}
      onError={() => setFailedSrc(src)}
    />
  );
}

interface VideoProps {
  src: string;
  poster: string;
  autoPlay?: boolean;
  className?: string;
}

export function SignVideo({
  src,
  poster,
  className,
  autoPlay = true,
}: VideoProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  if (!src || failedSrc === src) {
    return <SignImage src={poster} className={className} />;
  }

  return (
    <video
      className={className}
      src={mediaProxyUrl(src)}
      poster={mediaProxyUrl(poster) || (autoPlay ? DEFAULT_IMAGE : undefined)}
      autoPlay={autoPlay}
      muted
      loop={autoPlay}
      playsInline
      preload={autoPlay ? "auto" : "metadata"}
      onError={() => setFailedSrc(src)}
    />
  );
}
