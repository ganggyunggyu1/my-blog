type ClipProps = {
  src: string;
  poster: string;
  label: string;
  width: number | string;
  height: number | string;
  children?: React.ReactNode;
};

export const Clip = ({ src, poster, label, width, height, children }: ClipProps) => (
  <figure className="fig">
    <video
      src={src}
      poster={poster}
      aria-label={label}
      width={width}
      height={height}
      autoPlay
      muted
      loop
      playsInline
      controls
      preload="metadata"
    />
    {children && <figcaption>{children}</figcaption>}
  </figure>
);
