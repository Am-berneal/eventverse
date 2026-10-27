// <img> that falls back to a brand gradient if the photo fails to load
export default function Img({ src, className = "", rounded = "", ...props }) {
  return (
    <span className={`block overflow-hidden bg-gradient-to-br from-brand/50 via-surface-2 to-hot/40 ${rounded} ${className}`}>
      <img
        src={src}
        alt=""
        loading="lazy"
        onError={(e) => (e.currentTarget.style.visibility = "hidden")}
        className="h-full w-full object-cover"
        {...props}
      />
    </span>
  );
}
