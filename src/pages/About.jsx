import { Helmet } from "@dr.pogodin/react-helmet";
import Profile from "../components/Profile.jsx";  // 👈 add this

export default function About() {
  return (
    <>
      <Helmet>
        <title>About — Tamana Majedi</title>
        <meta
          name="description"
          content="Learn about Tamana Majedi — a frontend developer focused on elegant, interactive React interfaces, with a love for learning and clean UI."
        />
        <meta property="og:title" content="About — Tamana Majedi" />
        <meta property="og:type" content="website" />
      </Helmet>

      <section className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-3xl font-semibold mb-6 text-[var(--text)]">About Me</h1>

        {/* 👇 add this block (optional) */}
        <div className="mb-6">
          <Profile />
        </div>

        <p className="leading-7 text-[var(--text)]">
          I started my journey in web development out of curiosity about how websites
          work — and it quickly turned into a passion. Now, I focus on creating
          beautiful, interactive interfaces with React and JavaScript. I enjoy turning
          ideas into real digital experiences.
        </p>

        <h2 className="text-xl font-semibold mt-10 mb-3 text-[var(--text)]">
          My Hobbies :
        </h2>
        <ul className="list-disc pl-6 space-y-2">
          <li className="text-[var(--muted)]">Reading tech blogs</li>
          <li className="text-[var(--muted)]">Teaching English</li>
          <li className="text-[var(--muted)]">Watching coding tutorials</li>
          <li className="text-[var(--muted)]">Traveling and photography</li>
        </ul>

        <blockquote className="mt-10 border-l-4 pl-4" style={{ borderColor: "var(--accent)" }}>
          <p className="italic text-[var(--text)]">
            “The future belongs to those who believe in the beauty of their dreams.”
          </p>
        </blockquote>
      </section>
    </>
  );
}
