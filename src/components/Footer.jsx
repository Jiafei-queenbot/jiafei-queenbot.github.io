import config from "../config";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p><span className="occult-eye" aria-hidden="true" /> © {new Date().getFullYear()} {config.footer.copyright} · {config.footer.builtWith}</p>
        <a className="text-link" href="#home">回到顶部 <span aria-hidden="true">↑</span></a>
      </div>
    </footer>
  );
}
