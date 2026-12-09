import { useState } from "react";
import config from "../config";
import "./Hero.css";

export default function Hero({ profile }) {
  const [failedAvatar, setFailedAvatar] = useState(null);
  const avatar = config.avatarUrl || profile?.avatar_url;

  return (
    <section id="home" className="hero-section" aria-labelledby="hero-title">
      <div className="hero-scene" aria-hidden="true">
        <img src="/art/cthulhu-rlyeh.webp" alt="" width="1536" height="1024" />
        <div className="hero-signal">
          <img src="/art/cthulhu-pixel-signal.webp" alt="" fetchPriority="high" width="768" height="512" />
        </div>
      </div>
      <div className="hero-display-corners" aria-hidden="true" />
      <div className="hero-inner container">
        <div className="hero-content">
          <p className="hero-kicker"><span aria-hidden="true" className="occult-eye" /> 深海档案</p>
          <h1 id="hero-title">{config.name}</h1>
          <p className="hero-title">{config.title}</p>
          <p className="hero-bio">{config.bio}</p>
          <ul className="hero-interests" aria-label="兴趣">
            {config.skills.map((skill) => <li key={skill}>{skill}</li>)}
          </ul>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">
              潜入项目档案 <span aria-hidden="true">↓</span>
            </a>
            <a className="button button-outline hero-terminal-link pixel-label" href={`https://github.com/${config.githubUsername}`} target="_blank" rel="noopener noreferrer">
              <span className="pixel-indicator" aria-hidden="true" /> GitHub <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        <figure className="portrait ornate-frame">
          <div className="portrait-image">
            {avatar && failedAvatar !== avatar ? (
              <img
                src={avatar}
                alt={`${config.name} 的 GitHub 头像`}
                width="192"
                height="192"
                onError={() => setFailedAvatar(avatar)}
              />
            ) : (
              <span className="portrait-initial" aria-hidden="true">{config.name[0]}</span>
            )}
          </div>
          <figcaption className="pixel-label">@{config.githubUsername}</figcaption>
        </figure>
      </div>
    </section>
  );
}
