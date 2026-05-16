import "./Footer.css";

export default function Footer() {
  return (
    <footer className="siteFooter">
      <p>© {new Date().getFullYear()} Mithlesh Kanaujia. Built with React and plain CSS.</p>
    </footer>
  );
}
