import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Gallery from "./components/Gallery";
import Heatmap from "./components/Heatmap";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import config from "./config";
import { useGitHub } from "./hooks/useGitHub";
import "./App.css";

export default function App() {
  const { profile, repos, loading, error } = useGitHub(config.githubUsername);

  return (
    <>
      <a className="skip-link" href="#main">跳到主要内容</a>
      <Navbar />
      <main id="main" tabIndex={-1}>
        <Hero profile={profile} />
        <Projects repos={repos} loading={loading} error={error} />
        <Gallery />
        <div className="site-details-wrap">
          <div className="container site-details">
            <Heatmap profile={profile} />
            <Contact />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
