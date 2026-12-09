import { useEffect, useState } from "react";

const GITHUB_API = "https://api.github.com";

async function getJson(path, signal) {
  const response = await fetch(`${GITHUB_API}${path}`, { signal });
  if (!response.ok) throw new Error(`GitHub returned HTTP ${response.status}`);
  return response.json();
}

export function useGitHub(username) {
  const [profile, setProfile] = useState(null);
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!username || username === "your-username") {
      setLoading(false);
      return;
    }

    const controller = new AbortController();
    const path = `/users/${encodeURIComponent(username)}`;
    setLoading(true);
    setError(false);

    getJson(path, controller.signal).then(
      (data) => { if (!controller.signal.aborted) setProfile(data); },
      () => {},
    );
    getJson(`${path}/repos?sort=stars&per_page=6&type=owner`, controller.signal).then(
      (data) => {
        if (controller.signal.aborted) return;
        setRepos(data);
        setLoading(false);
      },
      () => {
        if (controller.signal.aborted) return;
        setError(true);
        setLoading(false);
      },
    );

    return () => controller.abort();
  }, [username]);

  return { profile, repos, loading, error };
}

export function useContributions(username) {
  const [activity, setActivity] = useState({ days: [], total: 0, status: "loading" });

  useEffect(() => {
    if (!username || username === "your-username") return;

    const controller = new AbortController();
    const path = `/users/${encodeURIComponent(username)}/events/public?per_page=100`;
    getJson(path, controller.signal).then(
      (events) => {
        if (controller.signal.aborted) return;

        const today = new Date();
        const counts = new Map();
        for (let offset = 29; offset >= 0; offset--) {
          const day = new Date(today);
          day.setUTCDate(today.getUTCDate() - offset);
          counts.set(day.toISOString().slice(0, 10), 0);
        }

        for (const event of events) {
          const date = event.created_at.slice(0, 10);
          if (counts.has(date)) counts.set(date, counts.get(date) + 1);
        }

        const days = Array.from(counts, ([date, count]) => ({ date, count }));
        setActivity({ days, total: days.reduce((sum, day) => sum + day.count, 0), status: "ready" });
      },
      () => {
        if (!controller.signal.aborted) setActivity({ days: [], total: 0, status: "error" });
      },
    );

    return () => controller.abort();
  }, [username]);

  return activity;
}
