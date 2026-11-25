export default function Button({
  variant = "primary",
  full = false,
  children,
  ...props
}) {
  return (
    <button
      className={`btn btn--${variant} ${full ? "btn--full" : ""}`}
      {...props}
    >
      {children}
    </button>
  );
}
