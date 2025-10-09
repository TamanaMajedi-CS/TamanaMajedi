import { Helmet } from "@dr.pogodin/react-helmet";
import Hero from "../components/Hero.jsx";
import { PROJECTS } from "../data/projects.js";
import ProjectCard from "../components/ProjectCard.jsx";
import FeedbackWall from "../components/FeedbackWall.jsx";

export default function Home() {
  // ensure unique featured items (keep your Map-based de-dupe)
  const featured = Array.from(
    new Map(
      PROJECTS.filter(p => p.featured)
        .concat(PROJECTS.slice(0, 1))
        .map(p => [p.id, p])
    ).values()
  );

  return (
    <>
      {/* SEO */}
      <Helmet>
        <title>Home — Tamana Majedi</title>
        <meta
          name="description"
          content="Frontend Developer building elegant, accessible React apps. Explore featured work, recent projects, and feedback."
        />
        <meta property="og:title" content="Home — Tamana Majedi" />
        <meta property="og:type" content="website" />
      </Helmet>

      {/* Content */}
      <div className="text-[var(--text)]">
        <Hero />

        <div className="max-w-6xl mx-auto px-4 pb-12">
          <h2 className="text-2xl font-semibold mb-4 text-[var(--text)]">
            Featured Work
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            {featured.map(p => (
              <ProjectCard key={p.id} project={p} />
            ))}
          </div>
        </div>

        <FeedbackWall />
      </div>
    </>
  );
}
