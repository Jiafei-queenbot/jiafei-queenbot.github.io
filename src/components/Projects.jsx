import config from "../config";
import "./Projects.css";

export default function Projects({ repos, loading, error }) {
  const githubUrl = `https://github.com/${config.githubUsername}`;
  const featured = config.featuredProject;
  const featuredRepo = featured && repos.find((repo) => repo.name === featured.name);
  const otherRepos = repos.filter((repo) => repo.name !== featured?.name);

  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <div className="container">
        <div className="section-heading">
          <div>
            <h2 id="projects-title">项目档案</h2>
            <p>我在 GitHub 上公开的作品。</p>
          </div>
          <a className="text-link" href={`${githubUrl}?tab=repositories`} target="_blank" rel="noopener noreferrer">
            所有仓库 <span aria-hidden="true">↗</span>
          </a>
        </div>

        {featured && (
          <a
            className="featured-project"
            href={featuredRepo?.html_url || `${githubUrl}/${featured.name}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className="project-copy">
              <p className="project-repo pixel-label">{featured.name}</p>
              <h3>{featured.title}</h3>
              <p className="project-description">{featured.description}</p>
              <ul className="project-tags pixel-label" aria-label="技术栈">
                {featured.stack.map((tech) => <li key={tech}>{tech}</li>)}
              </ul>
              <span className="project-cta">查看源码 <span aria-hidden="true">↗</span></span>
            </div>
            <div className="project-art ornate-frame" aria-hidden="true">
              <img src="/art/rlyeh-archive.webp" alt="" width="1200" height="800" loading="lazy" decoding="async" />
              <span className="project-code pixel-label">&lt;/&gt;</span>
            </div>
          </a>
        )}

        {otherRepos.length > 0 && (
          <ul className="project-list">
            {otherRepos.map((repo) => (
              <li key={repo.id}>
                <a href={repo.html_url} target="_blank" rel="noopener noreferrer">
                  <div>
                    <h3>{repo.name}</h3>
                    {repo.description && <p>{repo.description}</p>}
                  </div>
                  <div className="project-meta">
                    {repo.language && <span>{repo.language}</span>}
                    <span aria-label={`${repo.stargazers_count} 个 Star`}>☆ {repo.stargazers_count}</span>
                    <span aria-hidden="true">↗</span>
                  </div>
                </a>
              </li>
            ))}
          </ul>
        )}
        {!featured && otherRepos.length === 0 && (
          <p className="empty-note" role="status">
            {loading ? "正在读取公开仓库…" : error ? "暂时无法读取仓库，可从 GitHub 查看。" : "暂无公开仓库。"}
          </p>
        )}
      </div>
    </section>
  );
}
