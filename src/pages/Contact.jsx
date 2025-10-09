
// src/pages/Contact.jsx
import { useEffect, useState } from "react";
import { Helmet } from "@dr.pogodin/react-helmet";
import useLocalStorage from "../hooks/useLocalStorage.js";
import useDebounced from "../hooks/useDebounced.js";

export default function Contact() {
  const [name, setName] = useLocalStorage("contact_name", "");
  const [email, setEmail] = useLocalStorage("contact_email", "");
  const [message, setMessage] = useLocalStorage("contact_message", "");
  const [alert, setAlert] = useState("");
  const debEmail = useDebounced(email, 400);
  const emailValid = /.+@.+\..+/.test(debEmail);

  useEffect(() => {
    if (name || email || message) setAlert("You have unsent message data saved!");
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!name || !message || !emailValid) {
      setAlert("Please fill required fields correctly.");
      return;
    }
    setAlert(`Thank you, ${name}! Your message was sent.`);
    try {
      const confetti = (await import("canvas-confetti")).default;
      confetti({ particleCount: 140, spread: 70, origin: { y: 0.6 } });
    } catch {}
    setName(""); setEmail(""); setMessage("");
  }

  return (
    <>
      {/* Page SEO */}
      <Helmet>
        <title>Contact — Tamana Majedi</title>
        <meta
          name="description"
          content="Get in touch with Tamana Majedi — Frontend Developer. Send a message about collaborations, internships, or freelance work."
        />
        <link rel="canonical" href="https://your-vercel-site.vercel.app/contact" />

        {/* Open Graph / Twitter */}
        <meta property="og:title" content="Contact — Tamana Majedi" />
        <meta
          property="og:description"
          content="Reach out to Tamana Majedi for frontend projects, collaborations, or opportunities."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://your-vercel-site.vercel.app/contact" />
        <meta property="og:image" content="/images/og-image.jpg" />
        <meta name="twitter:card" content="summary_large_image" />
      </Helmet>

      {/* Contact UI */}
      <section className="max-w-3xl mx-auto px-4 py-10">
        <h1 className="text-3xl font-semibold mb-4 text-[var(--text)]">Contact</h1>

        {alert && <div className="card text-sm mb-4">{alert}</div>}

        <form onSubmit={handleSubmit} className="card grid gap-4">
          <label className="grid gap-1">
            <span className="text-sm text-[var(--text)]">Name *</span>
            <input className="input" value={name} onChange={e=>setName(e.target.value)} />
            {!name && <span className="err">Name is required.</span>}
          </label>

          <label className="grid gap-1">
            <span className="text-sm text-[var(--text)]">Email *</span>
            <input className="input" type="email" value={email} onChange={e=>setEmail(e.target.value)} />
            {debEmail && !emailValid && <span className="err">Enter a valid email.</span>}
          </label>

          <label className="grid gap-1">
            <span className="text-sm text-[var(--text)]">Message *</span>
            <textarea className="input h-36" value={message} onChange={e=>setMessage(e.target.value)} />
            {!message && <span className="err">Message is required.</span>}
          </label>

          <button className="btn w-fit">Send Message</button>
        </form>

        {/* Live preview */}
        <div className="mt-6 text-sm text-[var(--muted)]">
          <b className="text-[var(--text)]">Live preview:</b>
          <div className="card mt-2 p-3">
            <div><b className="text-[var(--text)]">Name:</b> {name || "—"}</div>
            <div><b className="text-[var(--text)]">Email:</b> {email || "—"}</div>
            <div><b className="text-[var(--text)]">Message:</b> {message || "—"}</div>
          </div>
        </div>
      </section>
    </>
  );
}
