import Button from "../ui/Button";

export default function SocialButton({ children, ...props }) {
  return (
    <Button type="button" variant="outline" full {...props}>
      <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
        <path
          fill="currentColor"
          d="M21.35 11.1H12v2.9h5.35c-.5 2.4-2.5 3.5-5.35 3.5a5.9 5.9 0 1 1 0-11.8c1.5 0 2.8.5 3.8 1.5l2.1-2.1A9 9 0 0 0 12 3a9 9 0 1 0 0 18c5.2 0 8.6-3.6 8.6-8.8 0-.4 0-.8-.1-1.1z"
        />
      </svg>
      {children}
    </Button>
  );
}
