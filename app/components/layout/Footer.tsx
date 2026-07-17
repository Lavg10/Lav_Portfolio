export default function Footer() {
  return (
    <footer className="border-t border-border px-6 py-8 text-center text-sm text-muted">
      <p>
        &copy; {new Date().getFullYear()} Lab Gurung. Built with Next.js &amp;
        Tailwind CSS.
      </p>
    </footer>
  );
}
