import Button from "../ui/Button";

export default function SocialButton({ children, ...props }) {
  return (
    <Button type="button" variant="outline" full {...props}>
      <img src="/images/google.png" alt="" width="18" height="18" />
      {children}
    </Button>
  );
}
