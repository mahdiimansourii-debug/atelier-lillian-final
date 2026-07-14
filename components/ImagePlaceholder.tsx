/**
 * Drop real photography into /public/images/ and pass its filename as `src`
 * (e.g. src="/images/architecture-basalt-hall.jpg") to replace the placeholder.
 * Until then, this renders a labeled slot so the layout stays correct.
 */
export default function ImagePlaceholder({
  label,
  filename,
  src,
  alt = '',
  aspect = '4 / 3',
  className = '',
}: {
  label: string;
  filename: string;
  src?: string;
  alt?: string;
  aspect?: string;
  className?: string;
}) {
  return (
    <div
      className={`img-placeholder ${className}`}
      style={{ aspectRatio: aspect }}
    >
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt={alt} />
      ) : (
        <div className="ph-label">
          <b>{label}</b>
          expected file: {filename}
        </div>
      )}
    </div>
  );
}
