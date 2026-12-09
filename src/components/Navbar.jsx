import config from "../config";
import "./Navbar.css";

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-inner container">
        <a href="#home" className="nav-logo pixel-label">
          <span className="logo-mark" aria-hidden="true"><span className="pixel-cthulhu" /></span>
          {config.name}
        </a>
        <nav aria-label="主导航">
          <ul className="nav-links">
            <li><a href="#projects">项目档案</a></li>
            <li><a href="#gallery">相册</a></li>
            <li><a href="#contact">联系</a></li>
            <li className="nav-external pixel-label">
              <a href={`https://github.com/${config.githubUsername}`} target="_blank" rel="noopener noreferrer">
                GitHub <span aria-hidden="true">↗</span>
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
