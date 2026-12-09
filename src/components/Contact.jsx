import config from "../config";
import "./Contact.css";

export default function Contact() {
  const email = config.email?.trim();
  const links = [
    { name: "GitHub", url: `https://github.com/${config.githubUsername}`, detail: `@${config.githubUsername}` },
    ...config.social.filter((social) => social.name !== "GitHub"),
  ];

  return (
    <section id="contact" className="contact-panel" aria-labelledby="contact-title">
      <h2 id="contact-title">保持联系</h2>
      <ul className="contact-list">
        {email && email !== "your-email@example.com" && (
          <li><a href={`mailto:${email}`}><strong>邮箱</strong><span>{email}</span><span aria-hidden="true">↗</span></a></li>
        )}
        {links.map((link) => (
          <li key={link.url}>
            <a href={link.url} target="_blank" rel="noopener noreferrer">
              <strong>{link.name}</strong>
              {link.detail && <span>{link.detail}</span>}
              <span aria-hidden="true">↗</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
