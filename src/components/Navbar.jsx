import config from "../config";
import "./Navbar.css";

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-inner container">
        <a href="#home" className="nav-logo">
          <span className="logo-mark" aria-hidden="true">{config.name[0]}</span>
          {config.name}
        </a>
        <nav aria-label="主导航">
          <ul className="nav-links">
            <li><a href="#projects">项目</a></li>
            <li><a href="#gallery">相册</a></li>
            <li><a href="#contact">联系</a></li>
            <li className="nav-external">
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
