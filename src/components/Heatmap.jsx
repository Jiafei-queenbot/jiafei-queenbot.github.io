import { useContributions } from "../hooks/useGitHub";
import config from "../config";
import "./Heatmap.css";

const dateLabel = new Intl.DateTimeFormat("zh-CN", {
  month: "numeric",
  day: "numeric",
  timeZone: "UTC",
});

export default function Heatmap({ profile }) {
  const { days, total, status } = useContributions(config.githubUsername);
  if (!config.githubUsername || config.githubUsername === "your-username") return null;

  return (
    <section className="activity-panel" aria-labelledby="activity-title">
      <h2 id="activity-title"><span className="pixel-label">GitHub</span> 动态</h2>
      {status === "ready" ? (
        <>
          <p>近 30 天记录了 {total} 次公开活动</p>
          <div className="activity-graph" aria-hidden="true">
            {days.map(({ date, count }) => (
              <span
                key={date}
                className={`activity-day activity-level-${Math.min(count, 4)}`}
                title={`${dateLabel.format(new Date(date))} · ${count} 次活动`}
              />
            ))}
          </div>
          <div className="activity-range pixel-label" aria-hidden="true">
            <span>{dateLabel.format(new Date(days[0].date))}</span>
            <span>{dateLabel.format(new Date(days.at(-1).date))}</span>
          </div>
        </>
      ) : (
        <p role="status">{status === "loading" ? "正在读取公开动态…" : "暂时无法读取公开动态。"}</p>
      )}
      {Number.isInteger(profile?.public_repos) && (
        <dl className="activity-stats">
          <div><dt>公开仓库</dt><dd>{profile.public_repos}</dd></div>
          <div><dt>关注者</dt><dd>{profile.followers}</dd></div>
          <div><dt>正在关注</dt><dd>{profile.following}</dd></div>
        </dl>
      )}
      <a className="text-link" href={`https://github.com/${config.githubUsername}`} target="_blank" rel="noopener noreferrer">
        查看 GitHub 主页 <span aria-hidden="true">↗</span>
      </a>
    </section>
  );
}
