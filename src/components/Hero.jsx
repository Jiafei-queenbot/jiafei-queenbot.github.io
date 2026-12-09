import { useState } from "react";
import config from "../config";
import "./Hero.css";

export default function Hero({ profile }) {
  const [failedAvatar, setFailedAvatar] = useState(null);
  const avatar = profile?.avatar_url || config.avatarUrl;

  return (
    <section id="home" className="hero-section container" aria-labelledby="hero-title">
      <div className="hero-content">
        <p className="hero-title">{config.title}</p>
        <h1 id="hero-title">{config.name}<span aria-hidden="true">.</span></h1>
        <p className="hero-bio">{config.bio}</p>
        <ul className="hero-interests" aria-label="兴趣">
          {config.skills.map((skill) => <li key={skill}>{skill}</li>)}
        </ul>
        <div className="hero-actions">
          <a className="button button-primary" href="#projects">
            看看我的项目 <span aria-hidden="true">↓</span>
          </a>
          <a className="button button-outline" href={`https://github.com/${config.githubUsername}`} target="_blank" rel="noopener noreferrer">
            GitHub <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>

      <div className="portrait-panel">
        <figure className="portrait">
          <div className="portrait-image">
            {avatar && failedAvatar !== avatar ? (
              <img
                src={avatar}
                alt={`${config.name} 的 GitHub 头像`}
                width="512"
                height="512"
                onError={() => setFailedAvatar(avatar)}
              />
            ) : (
              <span className="portrait-initial" aria-hidden="true">{config.name[0]}</span>
            )}
          </div>
          <figcaption>@{config.githubUsername}</figcaption>
        </figure>
      </div>
    </section>
  );
}
